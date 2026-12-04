#!/usr/bin/env python3
"""Gera um documento da Altis (DOCX e PDF) a partir de um markdown com front matter.

Uso:
    python3 gerar_documento.py docs/projeto/05-requisitos.md [--saida dist/documentos] [--sem-pdf]

Requisitos: pandoc, python-docx e PyYAML; LibreOffice (soffice) para o PDF e para os números de página do sumário.

O markdown segue os templates em plugin/templates/: front matter com identificação, histórico e aprovação; corpo com
as seções numeradas. Comentários HTML (<!-- -->) são instruções para quem escreve e não vão para o documento.
"""
import argparse
import copy
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

import yaml
from docx import Document
from docx.enum.section import WD_SECTION
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor

AZUL = "1F2A3A"
CINZA = RGBColor(0x59, 0x5F, 0x66)
PRETO = RGBColor(0x17, 0x19, 0x1C)
FONTE = "Arial"


def ler(caminho: Path):
    texto = caminho.read_text(encoding="utf-8")
    m = re.match(r"^---\n(.*?)\n---\n(.*)$", texto, re.S)
    if not m:
        sys.exit(f"{caminho}: falta o front matter (--- ... ---) no início do arquivo.")
    meta = yaml.safe_load(m.group(1)) or {}
    corpo = re.sub(r"<!--.*?-->", "", m.group(2), flags=re.S)
    for chave in ("documento", "titulo", "projeto", "cliente", "identificador", "versao"):
        if not meta.get(chave):
            sys.exit(f"{caminho}: o campo '{chave}' do front matter está vazio.")
    pendentes = sorted(set(re.findall(r"\{\{[A-Z_]+\}\}", texto)))
    if pendentes:
        print(f"aviso: marcadores não preenchidos: {', '.join(pendentes)}", file=sys.stderr)
    return meta, corpo


def celula(v):
    return str(v if v is not None else "").replace("|", "\\|").replace("\n", " ")


def montar_markdown(meta, corpo, sumario_linhas):
    partes = ["## Controle de versões", "",
              "Este histórico registra as versões do documento e as alterações realizadas em cada edição.", "",
              "| Versão | Data | Resumo das alterações |", "| --- | --- | --- |"]
    for h in meta.get("historico") or []:
        partes.append(f"| {celula(h.get('versao'))} | {celula(h.get('data'))} | {celula(h.get('resumo'))} |")
    partes.append("")
    if sumario_linhas is not None:
        partes += ["## Sumário {.sumario}", ""]
        for nivel, titulo, pagina in sumario_linhas:
            recuo = "\u2003\u2003" * (nivel - 2)
            seguro = re.sub(r"^(\d+)\.", r"\1\\.", titulo)
            partes.append(f"{recuo}{seguro} \u2026 {pagina}  ")
        partes.append("")
    partes.append(corpo.strip())
    ap = meta.get("aprovacao") or {}
    partes += ["", "## Aprovação da versão", "",
               "A assinatura do aprovador registra a concordância com a versão apresentada deste documento.", "",
               "| Versão | Data da aprovação | Responsável pela aprovação | Cargo ou papel | Empresa |",
               "| --- | --- | --- | --- | --- |",
               f"| {celula(meta['versao'])} | {celula(ap.get('data'))} | {celula(ap.get('responsavel'))} | "
               f"{celula(ap.get('cargo'))} | {celula(ap.get('empresa'))} |", "",
               "\\", "", "\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_  ",
               f"{ap.get('responsavel') or ''}  ", f"{ap.get('cargo') or ''}  ", f"{ap.get('empresa') or ''}", ""]
    return "\n".join(partes)


def titulos(corpo):
    """Títulos de nível 2 e 3 do corpo, na ordem, para o sumário."""
    lista = []
    for linha in corpo.splitlines():
        m = re.match(r"^(#{2,3})\s+(.+?)\s*$", linha)
        if m:
            lista.append((len(m.group(1)), m.group(2)))
    lista.append((2, "Aprovação da versão"))
    return lista


def campo(paragrafo, instrucao):
    run = paragrafo.add_run()
    for tipo, texto in (("begin", None), (None, instrucao), ("separate", None), (None, "1"), ("end", None)):
        if tipo:
            el = OxmlElement("w:fldChar")
            el.set(qn("w:fldCharType"), tipo)
            run._r.append(el)
        elif texto == instrucao:
            el = OxmlElement("w:instrText")
            el.set(qn("xml:space"), "preserve")
            el.text = instrucao
            run._r.append(el)
        else:
            el = OxmlElement("w:t")
            el.text = texto
            run._r.append(el)
    return run


def sombrear(cell, cor):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), cor)
    tcPr.append(shd)


def bordas(tabela):
    tblPr = tabela._tbl.tblPr
    b = OxmlElement("w:tblBorders")
    for lado in ("top", "left", "bottom", "right", "insideH", "insideV"):
        e = OxmlElement(f"w:{lado}")
        e.set(qn("w:val"), "single")
        e.set(qn("w:sz"), "4")
        e.set(qn("w:color"), "D5D8DC")
        b.append(e)
    tblPr.append(b)


def larguras(tabela, total_cm=16.6):
    """Distribui a largura útil da página: cada coluna recebe o mínimo para a maior palavra numa linha, e o resto vai
    para as colunas de texto longo, na proporção do texto que excede esse mínimo."""
    linhas = [[c.text.strip() for c in r.cells] for r in tabela.rows]
    n = max(len(l) for l in linhas)
    minimo, pesos = [], []
    for j in range(n):
        textos = [l[j] for l in linhas if j < len(l)]
        palavra = max([len(p) for t in textos for p in t.split()] + [3])
        corpo = [len(t) for t in textos[1:]] or [0]
        media = sum(corpo) / len(corpo)
        minimo.append(palavra * 0.19 + 0.5)  # Arial 8,5 pt ≈ 0,19 cm por caractere, mais as margens da célula
        pesos.append(max(media - palavra, 0) + 1)
    if sum(minimo) > total_cm:  # não cabe: só as colunas de palavras longas cedem, as curtas mantêm o mínimo
        teto_baixo, teto_alto = 0.0, max(minimo)
        for _ in range(40):
            teto = (teto_baixo + teto_alto) / 2
            teto_baixo, teto_alto = (teto, teto_alto) if sum(min(m, teto) for m in minimo) < total_cm else (teto_baixo, teto)
        minimo = [min(m, teto_baixo) for m in minimo]
    livre = max(total_cm - sum(minimo), 0)
    cm = [minimo[j] + livre * pesos[j] / sum(pesos) for j in range(n)]
    dxa = [int(c * total_cm / sum(cm) * 567) for c in cm]
    tblPr = tabela._tbl.tblPr
    for tag in ("w:tblW", "w:tblLayout"):
        for e in tblPr.findall(qn(tag)):
            tblPr.remove(e)
    w = OxmlElement("w:tblW"); w.set(qn("w:w"), str(sum(dxa))); w.set(qn("w:type"), "dxa"); tblPr.append(w)
    lay = OxmlElement("w:tblLayout"); lay.set(qn("w:type"), "fixed"); tblPr.append(lay)
    grid = tabela._tbl.tblGrid
    for g in list(grid):
        grid.remove(g)
    for d in dxa:
        g = OxmlElement("w:gridCol"); g.set(qn("w:w"), str(d)); grid.append(g)
    for r in tabela.rows:
        for j, c in enumerate(r.cells[:n]):
            tcPr = c._tc.get_or_add_tcPr()
            for e in tcPr.findall(qn("w:tcW")):
                tcPr.remove(e)
            tw = OxmlElement("w:tcW"); tw.set(qn("w:w"), str(dxa[j])); tw.set(qn("w:type"), "dxa")
            tcPr.insert(0, tw)


def fonte(run, tamanho=None, negrito=None, cor=None):
    run.font.name = FONTE
    run._element.get_or_add_rPr().get_or_add_rFonts().set(qn("w:eastAsia"), FONTE)
    if tamanho:
        run.font.size = Pt(tamanho)
    if negrito is not None:
        run.font.bold = negrito
    if cor is not None:
        run.font.color.rgb = cor


def estilizar(caminho_docx: Path, meta):
    doc = Document(str(caminho_docx))
    por_nome = {st.name.lower(): st for st in doc.styles}
    for nome in ("Normal", "Body Text", "First Paragraph", "Compact"):
        st = por_nome.get(nome.lower())
        if st is not None:
            st.font.name = FONTE
            st.font.size = Pt(10.5)
            st.font.color.rgb = PRETO
            st.paragraph_format.space_after = Pt(6)
            st.paragraph_format.line_spacing = 1.15
    for nome, tam in (("Heading 2", 13), ("Heading 3", 11.5), ("Heading 4", 10.5)):
        st = por_nome.get(nome.lower())
        if st is not None:
            st.font.name = FONTE
            st.font.size = Pt(tam)
            st.font.bold = True
            st.font.italic = False
            st.font.color.rgb = PRETO
            st.paragraph_format.space_before = Pt(14 if nome == "Heading 2" else 10)
            st.paragraph_format.space_after = Pt(6)
            st.paragraph_format.keep_with_next = True

    for p in doc.paragraphs:
        for r in p.runs:
            r.font.name = FONTE

    for t in doc.tables:
        t.alignment = WD_TABLE_ALIGNMENT.CENTER
        bordas(t)
        larguras(t)
        for i, linha in enumerate(t.rows):
            for c in linha.cells:
                if i == 0:
                    sombrear(c, AZUL)
                for p in c.paragraphs:
                    p.paragraph_format.space_after = Pt(2)
                    for r in p.runs:
                        fonte(r, 8.5, True if i == 0 else None, RGBColor(0xFF, 0xFF, 0xFF) if i == 0 else PRETO)

    # Capa
    corpo = doc.element.body
    primeiro = corpo[0]
    capa = []

    def linha_capa(texto, tamanho, negrito=False, cor=PRETO, antes=0, depois=4):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(antes)
        p.paragraph_format.space_after = Pt(depois)
        fonte(p.add_run(texto), tamanho, negrito, cor)
        capa.append(p._p)
        return p

    linha_capa("ALTIS LAB+", 11, antes=120, depois=48)
    linha_capa(meta["titulo"], 24, True, depois=36)
    for rotulo, valor in (("Projeto", meta["projeto"]), ("Cliente", meta["cliente"]),
                          ("Identificador do documento", meta["identificador"]), ("Versão apresentada", meta["versao"])):
        linha_capa(rotulo, 9.5, True, depois=0)
        linha_capa(str(valor), 9.5, depois=12)
    quebra = doc.add_paragraph()
    quebra.add_run().add_break(WD_BREAK.PAGE)
    capa.append(quebra._p)
    for el in capa:
        primeiro.addprevious(el)

    # Página, margens, cabeçalho e rodapé
    for s in doc.sections:
        s.page_height, s.page_width = Cm(29.7), Cm(21.0)
        s.left_margin = s.right_margin = Cm(2.2)
        s.top_margin, s.bottom_margin = Cm(2.2), Cm(2.0)
        s.different_first_page_header_footer = True
        for nome_estilo in ("header", "footer"):
            st = por_nome.get(nome_estilo)
            if st is not None:
                st.font.name = FONTE
                st.font.size = Pt(7.5)
        cab = s.header.paragraphs[0]
        cab.text = ""
        fonte(cab.add_run(f"{meta['projeto']}  |  {meta['cliente']}  |  Altis Lab+  |  {meta['titulo']}"), 7.5, cor=CINZA)
        rod = s.footer.paragraphs[0]
        rod.text = ""
        rod.alignment = WD_ALIGN_PARAGRAPH.RIGHT
        fonte(rod.add_run("Página "), 7.5, cor=CINZA)
        fonte(campo(rod, "PAGE"), 7.5, cor=CINZA)
    doc.save(str(caminho_docx))


def pandoc(md: str, destino: Path, pasta_base: Path):
    with tempfile.NamedTemporaryFile("w", suffix=".md", delete=False, encoding="utf-8") as f:
        f.write(md)
        entrada = f.name
    subprocess.run(["pandoc", entrada, "-f", "markdown", "-t", "docx", "-o", str(destino),
                    "--resource-path", str(pasta_base)], check=True)


def para_pdf(docx: Path, pasta: Path):
    soffice = shutil.which("soffice") or shutil.which("libreoffice")
    if not soffice:
        return None
    subprocess.run([soffice, "--headless", "--convert-to", "pdf", "--outdir", str(pasta), str(docx)],
                   check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    pdf = pasta / (docx.stem + ".pdf")
    return pdf if pdf.exists() else None


def paginas_dos_titulos(pdf: Path, lista):
    """Procura cada título no texto do PDF, a partir da página do anterior, ignorando a capa e o sumário."""
    texto = subprocess.run(["pdftotext", "-layout", str(pdf), "-"], capture_output=True, text=True).stdout
    paginas = texto.split("\f")
    resultado, inicio = [], 1
    for nivel, titulo in lista:
        alvo = re.sub(r"\s+", " ", titulo).strip()
        achou = None
        for i in range(inicio, len(paginas)):
            linhas = [re.sub(r"\s+", " ", l).strip() for l in paginas[i].splitlines()]
            if alvo in linhas:
                achou = i
                break
        if achou is None:
            resultado.append((nivel, titulo, ""))
        else:
            resultado.append((nivel, titulo, str(achou + 1)))
            inicio = achou
    return resultado


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("arquivo", type=Path)
    ap.add_argument("--saida", type=Path, default=Path("dist/documentos"))
    ap.add_argument("--sem-pdf", action="store_true")
    a = ap.parse_args()

    meta, corpo = ler(a.arquivo)
    a.saida.mkdir(parents=True, exist_ok=True)
    nome = f"{meta['identificador']}_v{meta['versao']}"
    docx = a.saida / f"{nome}.docx"
    lista = titulos(corpo) if meta.get("sumario") else None

    def renderizar(sumario):
        pandoc(montar_markdown(meta, corpo, sumario), docx, a.arquivo.parent)
        estilizar(docx, meta)

    renderizar([(n, t, "0") for n, t in lista] if lista else None)
    pdf = None
    if not a.sem_pdf:
        pdf = para_pdf(docx, a.saida)
        if pdf and lista and shutil.which("pdftotext"):
            renderizar(paginas_dos_titulos(pdf, lista))
            pdf = para_pdf(docx, a.saida)
        if not pdf:
            print("aviso: LibreOffice não encontrado; gerado só o DOCX.", file=sys.stderr)
    print(docx)
    if pdf:
        print(pdf)


if __name__ == "__main__":
    main()
