// Cabeçalho, menu e rodapé comuns a todas as páginas.
(function () {
  var paginas = [
    ["index.html", "Início"],
    ["como-funciona.html", "Como funciona"],
    ["elephant-goldfish.html", "Elephant-Goldfish"],
    ["fluxograma.html", "Fluxograma"],
    ["fluxo.html", "Fluxo"],
    ["execucao.html", "Uma execução"],
    ["gates.html", "Gates"],
    ["papeis.html", "Papéis e agentes"],
    ["documentos.html", "Documentos"],
    ["ferramentas.html", "Ferramentas e MCPs"],
    ["evolucao.html", "Fábrica semiautônoma"],
    ["glossario.html", "Glossário"]
  ];
  var atual = location.pathname.split("/").pop() || "index.html";

  try {
    var salvo = localStorage.getItem("altis-tema");
    if (salvo) document.documentElement.setAttribute("data-tema", salvo);
  } catch (e) {}

  var topo = document.createElement("header");
  topo.className = "topo";
  topo.innerHTML =
    '<div class="wrap"><a class="marca" href="index.html">Altis <span>SDD</span><small>v' + ALTIS.versao + '</small></a>' +
    '<nav class="menu" aria-label="Páginas">' +
    paginas.map(function (p) {
      return '<a href="' + p[0] + '"' + (p[0] === atual ? ' aria-current="page"' : "") + ">" + p[1] + "</a>";
    }).join("") +
    '</nav><button class="tema" type="button" aria-label="Alternar tema claro e escuro">◐</button></div>';
  document.body.prepend(topo);

  topo.querySelector(".tema").addEventListener("click", function () {
    var raiz = document.documentElement;
    var escuro = raiz.getAttribute("data-tema") === "escuro" ||
      (!raiz.getAttribute("data-tema") && matchMedia("(prefers-color-scheme: dark)").matches);
    var novo = escuro ? "claro" : "escuro";
    raiz.setAttribute("data-tema", novo);
    try { localStorage.setItem("altis-tema", novo); } catch (e) {}
  });

  var rodape = document.createElement("footer");
  rodape.className = "rodape";
  rodape.innerHTML = '<div class="wrap">Processo SDD da Altis Lab+ · versão ' + ALTIS.versao + " · atualizado em " + ALTIS.atualizado +
    '. Base: fluxo de projetos v0.4, <a href="https://github.com/google/elephant-goldfish-model">Elephant-Goldfish Model</a> e modelos de documentos da Altis.</div>';
  document.body.append(rodape);
})();

window.esc = function (s) {
  return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
  });
};

window.todosGates = function () {
  var lista = [];
  ALTIS.fases.forEach(function (f) {
    f.trilhas.forEach(function (t) {
      t.etapas.forEach(function (id) {
        var e = ALTIS.etapas[id];
        if (e.gate) lista.push({ id: id, etapa: e, fase: f, trilha: t });
      });
    });
  });
  return lista;
};
