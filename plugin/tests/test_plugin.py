"""Testes do plugin Altis SDD. Rode com: python3 -m pytest plugin/tests"""
import json
import re
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
SCRIPTS = RAIZ / "scripts"
SPEC = """# M02-RF-005 — Compartilhar vídeos

- Módulo: M02 — Catálogo
- Status: aprovada
- Origem: ata de 2026-01-10
- Tipo: novo
- Fonte no legado: legado/Videos.php:10

## Complexidade

`pontos_ia: 5` · `pontos_final: ` · uma linha.

## Descrição

O responsável compartilha um vídeo com a criança.

## Regras e condições

| ID | Regra | Fonte no legado |
| --- | --- | --- |
| RN-001 | Só o responsável compartilha. | Videos.php:12 |

## Critérios de aceite

| ID | Critério | Regras |
| --- | --- | --- |
| CA-01 | Dado um responsável, quando compartilha, então a criança vê o vídeo. | RN-001 |

## Plano de implementação

Interno.
"""


def skills():
    return sorted(p for p in (RAIZ / "skills").iterdir() if p.is_dir())


def test_skills_tem_frontmatter_valido():
    for d in skills():
        texto = (d / "SKILL.md").read_text(encoding="utf-8")
        m = re.match(r"---\nname: (.+)\ndescription: (.+)\n---\n", texto)
        assert m, f"{d.name}: frontmatter ausente ou fora do padrão"
        assert m.group(1) == d.name, f"{d.name}: o nome não bate com a pasta"
        assert len(m.group(2)) > 40, f"{d.name}: descrição curta demais"


def test_referencias_citadas_existem():
    existentes = {p.name for p in (RAIZ / "referencias").glob("*.md")}
    for d in skills():
        texto = (d / "SKILL.md").read_text(encoding="utf-8")
        for nome in re.findall(r"`([a-z-]+\.md)` em `referencias/`|`([a-z-]+\.md)`", texto):
            for n in nome:
                if n and n in {"gestao.md", "estimativa.md", "fluxo.md", "gates.md", "projeto.md", "principios.md",
                               "documentos.md", "gitlab.md", "spec.md", "ids.md"}:
                    assert n in existentes, f"{d.name}: referencia {n} não existe"


def test_fluxo_cita_so_skills_que_existem():
    nomes = {d.name for d in skills()}
    texto = (RAIZ / "referencias" / "fluxo.md").read_text(encoding="utf-8")
    for s in set(re.findall(r"`(altis(?:-[a-z]+)*)`", texto)):
        assert s in nomes, f"fluxo.md cita a skill inexistente {s}"


def test_nao_ha_notion_no_mcp():
    cfg = json.loads((RAIZ / ".mcp.json").read_text(encoding="utf-8"))
    assert set(cfg["mcpServers"]) == {"gitlab"}


def test_versoes_dos_manifestos_iguais():
    v1 = json.loads((RAIZ / ".claude-plugin" / "plugin.json").read_text(encoding="utf-8"))["version"]
    v2 = json.loads((RAIZ / ".codex-plugin" / "plugin.json").read_text(encoding="utf-8"))["version"]
    assert v1 == v2


def test_compilar_requisitos(tmp_path):
    (tmp_path / "specs" / "M02-RF-005").mkdir(parents=True)
    (tmp_path / "specs" / "M02-RF-005" / "spec.md").write_text(SPEC, encoding="utf-8")
    (tmp_path / "docs" / "projeto").mkdir(parents=True)
    req = tmp_path / "docs" / "projeto" / "05-requisitos.md"
    req.write_text((RAIZ / "templates" / "05-requisitos.md").read_text(encoding="utf-8"), encoding="utf-8")
    r = subprocess.run([sys.executable, "-I", str(SCRIPTS / "compilar_requisitos.py"), "--specs", str(tmp_path / "specs"),
                        "--req", str(req)], capture_output=True, text=True)
    assert r.returncode == 0, r.stderr
    saida = req.read_text(encoding="utf-8")
    assert "RN-001" in saida and "CA-01" in saida
    assert "Videos.php" not in saida, "a fonte no legado não pode ir para o documento do cliente"
    assert "pontos_ia" not in saida, "a complexidade é interna"
    assert "Interno." not in saida, "o plano de implementação é interno"


DIFERENCAS = """## Diferenças em relação ao legado

| ID | Hoje | No sistema novo | Motivo | Decisão | Fonte no legado |
| --- | --- | --- | --- | --- | --- |
| DL-01 | Quem só visualiza recebe "Acesso Negado". | Quem visualiza também abre o vídeo. | Defeito. | Ajuste simples, aceito na ata | Videos.php:40 |

"""


def compilar(tmp_path, spec):
    (tmp_path / "specs" / "M02-RF-005").mkdir(parents=True)
    (tmp_path / "specs" / "M02-RF-005" / "spec.md").write_text(spec, encoding="utf-8")
    (tmp_path / "docs" / "projeto").mkdir(parents=True)
    req = tmp_path / "docs" / "projeto" / "05-requisitos.md"
    req.write_text((RAIZ / "templates" / "05-requisitos.md").read_text(encoding="utf-8"), encoding="utf-8")
    r = subprocess.run([sys.executable, "-I", str(SCRIPTS / "compilar_requisitos.py"), "--specs", str(tmp_path / "specs"),
                        "--req", str(req)], capture_output=True, text=True)
    assert r.returncode == 0, r.stderr
    return req.read_text(encoding="utf-8"), r.stderr


def test_diferencas_do_legado_vao_ao_cliente_sem_a_fonte(tmp_path):
    saida, avisos = compilar(tmp_path, SPEC.replace("## Regras e condições", DIFERENCAS + "## Regras e condições"))
    assert "Diferenças em relação ao sistema atual" in saida and "DL-01" in saida
    assert "Videos.php" not in saida, "a fonte no legado não pode ir para o documento do cliente"
    assert "aviso" not in avisos


def test_sem_diferenca_nao_cria_secao(tmp_path):
    texto = SPEC.replace("## Regras e condições", "## Diferenças em relação ao legado\n\nNenhuma: o sistema novo "
                         "reproduz o comportamento atual.\n\n## Regras e condições")
    saida, _ = compilar(tmp_path, texto)
    assert "Diferenças em relação ao sistema atual" not in saida


def test_avisa_detalhe_do_legado_no_texto_do_cliente(tmp_path):
    texto = SPEC.replace("O responsável compartilha um vídeo com a criança.",
                         "O responsável compartilha um vídeo, como em Videos.php:12.")
    _, avisos = compilar(tmp_path, texto)
    assert "Videos.php:12" in avisos


def test_compilar_ignora_spec_nao_aprovada(tmp_path):
    (tmp_path / "specs" / "M02-RF-005").mkdir(parents=True)
    (tmp_path / "specs" / "M02-RF-005" / "spec.md").write_text(SPEC.replace("aprovada", "em revisão"), encoding="utf-8")
    (tmp_path / "docs" / "projeto").mkdir(parents=True)
    req = tmp_path / "docs" / "projeto" / "05-requisitos.md"
    req.write_text((RAIZ / "templates" / "05-requisitos.md").read_text(encoding="utf-8"), encoding="utf-8")
    subprocess.run([sys.executable, "-I", str(SCRIPTS / "compilar_requisitos.py"), "--specs", str(tmp_path / "specs"),
                    "--req", str(req)], capture_output=True, text=True)
    assert "RN-001" not in req.read_text(encoding="utf-8")


def test_larguras_somam_a_largura_util():
    from docx import Document
    from docx.oxml.ns import qn
    sys.path.insert(0, str(SCRIPTS))
    import gerar_documento as g
    doc = Document()
    t = doc.add_table(rows=3, cols=3)
    for i, linha in enumerate([["ID", "Regra", "Fonte"], ["RN-001", "Texto longo " * 12, "a.php"], ["RN-002", "Curto", "b.php"]]):
        for j, v in enumerate(linha):
            t.cell(i, j).text = v
    g.larguras(t, total_cm=16.6)
    total = sum(int(c.get(qn("w:w"))) for c in t._tbl.tblGrid)
    assert abs(total - int(16.6 * 567)) < 20


def test_base_do_prototipo_completa():
    """A camada Altis do protótipo tem as peças que a skill altis-prototipar cita, e o script é bash válido."""
    base = RAIZ / "prototipo" / "base"
    for rel in (
        "src/telas.js", "src/routes.js", "src/_nav.jsx", "src/prototipo.config.js", "src/mocks/README.md",
        "src/utils/loja.js", "src/components/TabelaDados.jsx", "src/components/ADefinir.jsx",
        "src/components/RefRequisito.jsx", "src/components/CabecalhoTela.jsx", "src/components/AvisoPrototipo.jsx",
        "telas.md", "vite.config.mjs",
    ):
        assert (base / rel).is_file(), rel
    script = SCRIPTS / "prototipo_base.sh"
    assert subprocess.run(["bash", "-n", str(script)]).returncode == 0
    assert 'CORE_UI_TAG="${CORE_UI_TAG:-v5.7.0}"' in script.read_text(encoding="utf-8")


def test_revisao_da_spec_proporcional_e_sem_modo_interativo():
    skill = (RAIZ / "skills" / "altis-revisar-spec" / "SKILL.md").read_text(encoding="utf-8")
    assert "`revisao-spec.md`" in skill
    assert (RAIZ / "referencias" / "revisao-spec.md").exists()
    assert (RAIZ / "referencias" / "revisores" / "fidelidade-legado.md").exists()
    assert "modo: interativo" not in skill, "a revisão roda em passada única (revisao-spec.md)"
    assert "`docs/projeto/` (requisitos e arquitetura)" not in skill, "o peixinho não lê docs/projeto/ inteiro"
