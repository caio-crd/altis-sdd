#!/usr/bin/env bash
# Cria a base de um protótipo Altis a partir do CoreUI Free Vue Admin Template (MIT).
# Uso: prototipo_base.sh <pasta-destino> [SIGLA] ["Nome do projeto"] ["Cliente"]
# A versão do template é fixa (CORE_UI_TAG) para que todo protótipo parta da mesma base.
set -euo pipefail

CORE_UI_REPO="https://github.com/coreui/coreui-free-vue-admin-template"
CORE_UI_TAG="${CORE_UI_TAG:-v5.6.0}"

DEST="${1:?Uso: prototipo_base.sh <pasta-destino> [SIGLA] [\"Nome do projeto\"] [\"Cliente\"]}"
SIGLA="${2:-PROJETO}"
NOME="${3:-$SIGLA}"
CLIENTE="${4:-Cliente}"
AQUI="$(cd "$(dirname "$0")" && pwd)"
CAMADA="$AQUI/../prototipo/base"

if [ -e "$DEST" ] && [ -n "$(ls -A "$DEST" 2>/dev/null)" ]; then
  echo "A pasta $DEST já existe e não está vazia. Use outra pasta ou apague-a antes." >&2
  exit 1
fi

git -c advice.detachedHead=false clone --quiet --depth 1 --branch "$CORE_UI_TAG" "$CORE_UI_REPO" "$DEST"
rm -rf "$DEST/.git" "$DEST/.github"

# Remove as telas de demonstração do template; o protótipo só tem telas do projeto.
rm -rf "$DEST"/src/views/{authentication,charts,components,dashboard,error-pages,forms,icons,theme,widgets}
rm -f "$DEST"/src/components/Docs*.vue "$DEST"/src/components/AppHeaderDropdownAccnt.vue \
      "$DEST"/src/styles/examples.scss "$DEST"/src/stores/theme.js "$DEST"/src/assets/icons/eye.js \
      "$DEST"/ARCHITECTURE.md "$DEST"/DEVELOPMENT.md "$DEST"/.cursorrules
rm -rf "$DEST"/src/assets/images "$DEST"/src/assets/brand "$DEST"/public

# Aplica a camada Altis (layout em pt-BR, aviso de protótipo, tabela, registro de telas).
cp -R "$CAMADA"/. "$DEST"/

# Preenche os dados do projeto.
python3 - "$DEST" "$SIGLA" "$NOME" "$CLIENTE" <<'PY'
import pathlib, sys
dest, sigla, nome, cliente = sys.argv[1:]
for rel in ("src/prototipo.config.js", "index.html", "README.md", "telas.md"):
    p = pathlib.Path(dest, rel)
    s = p.read_text(encoding="utf-8")
    s = s.replace("{{SIGLA}}", sigla).replace("{{PROJETO}}", nome).replace("{{CLIENTE}}", cliente)
    p.write_text(s, encoding="utf-8")
PY

# Nome do pacote e script que gera um único HTML para enviar ao cliente.
python3 - "$DEST" "$SIGLA" <<'PY'
import json, pathlib, sys
dest, sigla = sys.argv[1:]
p = pathlib.Path(dest, "package.json")
pkg = json.loads(p.read_text(encoding="utf-8"))
pkg["name"] = f"prototipo-{sigla.lower()}"
pkg["private"] = True
pkg.setdefault("scripts", {})["build:arquivo"] = "vite build --mode arquivo"
pkg.setdefault("devDependencies", {})["vite-plugin-singlefile"] = "^2.3.4"
for chave in ("description", "author", "homepage", "copyright", "repository", "bugs", "keywords"):
    pkg.pop(chave, None)
p.write_text(json.dumps(pkg, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
PY

echo "Base do protótipo criada em $DEST (CoreUI Free Vue $CORE_UI_TAG)."
echo "Próximos passos: cd $DEST && npm install && npm run dev"
