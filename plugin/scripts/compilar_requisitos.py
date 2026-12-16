#!/usr/bin/env python3
"""Compila as specs aprovadas no documento de requisitos (REQ) da Altis.

Uso:
    python3 compilar_requisitos.py [--specs specs] [--req docs/projeto/05-requisitos.md] [--status aprovada,implementada]

Lê specs/<RF>/spec.md (modelo em plugin/referencias/spec.md), agrupa por módulo e reescreve, no documento de
requisitos, só os trechos entre os marcadores:

    <!-- gerado: módulos e requisitos -->   ...   <!-- /gerado: módulos e requisitos -->
    <!-- gerado: regras compartilhadas -->  ...   <!-- /gerado: regras compartilhadas -->
    <!-- gerado: requisitos não funcionais --> ... <!-- /gerado: requisitos não funcionais -->

O resto do documento (visão geral, módulos, evolução) é escrito por pessoas e não é tocado.
Vão para o cliente a Descrição, as Diferenças em relação ao legado (como "diferenças em relação ao sistema atual"),
as Regras e condições e os Critérios de aceite, sem a coluna "Fonte no legado". O Comportamento do legado, o Plano de
implementação, as Decisões e as Pendências das specs não vão para o cliente. O script avisa quando um trecho que vai
para o cliente cita arquivo ou código do legado.
"""
import argparse
import re
import sys
from pathlib import Path

SECAO = re.compile(r"^##\s+(.+?)\s*$", re.M)


def secoes(texto):
    partes = {}
    marcas = list(SECAO.finditer(texto))
    for i, m in enumerate(marcas):
        fim = marcas[i + 1].start() if i + 1 < len(marcas) else len(texto)
        partes[m.group(1).strip().lower()] = texto[m.end():fim].strip()
    return partes


def campo(texto, nome):
    m = re.search(rf"^-\s*{nome}:\s*(.+)$", texto, re.M | re.I)
    return m.group(1).strip() if m else ""


def ler_spec(caminho: Path):
    texto = caminho.read_text(encoding="utf-8")
    m = re.match(r"^#\s+(\S+)\s+—\s+(.+)$", texto, re.M)
    if not m:
        print(f"aviso: {caminho} sem título '# ID — Título'; ignorada.", file=sys.stderr)
        return None
    s = secoes(texto)
    return {
        "id": m.group(1), "titulo": m.group(2).strip(), "caminho": caminho,
        "modulo": campo(texto, "Módulo"), "status": campo(texto, "Status").split("|")[0].strip().lower(),
        "descricao": s.get("descrição", ""), "regras": s.get("regras e condições", ""),
        "criterios": s.get("critérios de aceite", ""),
        "diferencas": s.get("diferenças em relação ao legado", ""),
    }


INTERNAS = {"fonte no legado"}


def sem_colunas_internas(texto):
    """Remove de tabelas markdown as colunas que não vão para o cliente (ex.: "Fonte no legado")."""
    saida, cortar = [], None
    for linha in texto.splitlines():
        if not linha.strip().startswith("|"):
            cortar = None
            saida.append(linha)
            continue
        celulas = [c.strip() for c in linha.strip().strip("|").split("|")]
        if cortar is None:
            cortar = {i for i, c in enumerate(celulas) if c.lower() in INTERNAS}
        if cortar:
            celulas = [c for i, c in enumerate(celulas) if i not in cortar]
            linha = "| " + " | ".join(celulas) + " |"
        saida.append(linha)
    return "\n".join(saida)


# Sinais de detalhe interno do legado num trecho que vai para o cliente: caminho de arquivo, arquivo com linha ou código.
VAZAMENTO = re.compile(r"`[^`]+`|\b[\w/.-]+\.(?:php|sql|js|ts|vue|java|cs|py|cshtml|aspx|xml)\b(?::\d+)?", re.I)


def sem_diferenca(texto):
    return not texto or texto.lower().startswith("nenhuma")


def avisar_vazamento(spec, trechos):
    for nome, texto in trechos:
        achados = sorted(set(VAZAMENTO.findall(texto)))
        if achados:
            print(f"aviso: {spec['id']} ({nome}) cita detalhe interno que vai para o cliente: {', '.join(achados)}. "
                  "Descreva o que o usuário vê e deixe arquivo e código na coluna 'Fonte no legado'.", file=sys.stderr)


def bloco_rf(spec, nivel="####"):
    regras, criterios = sem_colunas_internas(spec["regras"]), sem_colunas_internas(spec["criterios"])
    diferencas = "" if sem_diferenca(spec["diferencas"]) else sem_colunas_internas(spec["diferencas"])
    avisar_vazamento(spec, [("descrição", spec["descricao"]), ("diferenças", diferencas), ("regras", regras),
                            ("critérios", criterios)])
    linhas = [f"{nivel} {spec['id']} — {spec['titulo']}", "", spec["descricao"], ""]
    if diferencas:
        linhas += ["**Diferenças em relação ao sistema atual**", "",
                   "Neste requisito, o sistema novo funciona de forma diferente do sistema atual nos pontos abaixo.", "",
                   diferencas, ""]
    if spec["regras"]:
        linhas += ["**Regras e condições de funcionamento**", "",
                   "As regras e condições a seguir orientam o funcionamento deste requisito.", "",
                   regras, ""]
    if spec["criterios"]:
        linhas += ["**Critérios de aceite**", "",
                   "O requisito será considerado atendido quando as condições abaixo forem verificadas.", "",
                   criterios, ""]
    return "\n".join(linhas)


def ordem_rf(spec):
    m = re.search(r"(\d+)$", spec["id"])
    return int(m.group(1)) if m else 0


def substituir(doc, nome, conteudo):
    padrao = re.compile(rf"(<!-- gerado: {re.escape(nome)} -->)(.*?)(<!-- /gerado: {re.escape(nome)} -->)", re.S)
    if not padrao.search(doc):
        sys.exit(f"O documento não tem os marcadores '<!-- gerado: {nome} -->' e '<!-- /gerado: {nome} -->'.")
    return padrao.sub(lambda m: f"{m.group(1)}\n\n{conteudo.strip()}\n\n{m.group(3)}", doc)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--specs", type=Path, default=Path("specs"))
    ap.add_argument("--req", type=Path, default=Path("docs/projeto/05-requisitos.md"))
    ap.add_argument("--status", default="aprovada,implementada")
    a = ap.parse_args()
    aceitos = {s.strip() for s in a.status.split(",")}

    specs = [s for s in (ler_spec(p) for p in sorted(a.specs.glob("*/spec.md"))) if s]
    validas = [s for s in specs if s["status"] in aceitos]
    fora = [s["id"] for s in specs if s["status"] not in aceitos]

    rfs = sorted([s for s in validas if "-RF-" in s["id"]], key=ordem_rf)
    rnfs = sorted([s for s in validas if s["id"].startswith("RNF-")], key=ordem_rf)

    modulos, ordem = {}, []
    for s in rfs:
        chave = s["modulo"] or s["id"].split("-RF-")[0]
        if chave not in modulos:
            modulos[chave] = []
            ordem.append(chave)
        modulos[chave].append(s)
    texto_mod = []
    for chave in sorted(ordem):
        texto_mod += [f"### {chave}", "", "Os requisitos deste módulo estão relacionados a seguir.", ""]
        texto_mod += [bloco_rf(s) for s in modulos[chave]]

    compart = a.specs / "regras-compartilhadas.md"
    regras = compart.read_text(encoding="utf-8").strip() if compart.exists() else ""
    regras = re.sub(r"^#.*\n+", "", regras)

    doc = a.req.read_text(encoding="utf-8")
    doc = substituir(doc, "módulos e requisitos", "\n".join(texto_mod) or "Nenhum requisito aprovado ainda.")
    doc = substituir(doc, "regras compartilhadas", regras or "Nenhuma regra compartilhada registrada.")
    doc = substituir(doc, "requisitos não funcionais",
                     "\n".join(bloco_rf(s, "###") for s in rnfs) or "Nenhum requisito não funcional aprovado ainda.")
    a.req.write_text(doc, encoding="utf-8")

    print(f"{len(rfs)} RF e {len(rnfs)} RNF compilados em {a.req}.")
    if fora:
        print(f"Fora do documento (status não aceito): {', '.join(fora)}")


if __name__ == "__main__":
    main()
