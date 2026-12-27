/* PixelNexo Notícias — manchetes clicáveis: âncora por notícia + sumário de cada edição.
   Carregado por <script src="manchetes.js" defer> no index.html. Cria o próprio CSS e os próprios blocos,
   então sobrevive quando o index é reescrito a cada edição (mesmo padrão do atualizar.js).
   Pedido do Gilson em 27/12/2026: clicar numa manchete leva direto àquela notícia.
   - Cada <article class="item"> ganha id = slug do título (h2): minúsculas, sem acento, palavras separadas
     por hífen, até ~60 letras; se a notícia já tiver id no HTML, ele é respeitado; slug repetido ganha -2, -3…
   - No topo de cada <section class="edition">, logo depois do .edition-head, entra um
     <nav class="pn-sumario"> ("Nesta edição") com as manchetes daquela edição, cada uma ligando
     para a âncora da sua notícia na mesma página.
   - noticias.pixelnexo.com.br/#<slug> abre a página já posicionada naquela notícia: como os ids são
     criados por este script, ele refaz o salto do hash depois de montar tudo. */
(function () {
  "use strict";

  function slug(txt) {
    var s = (txt || "")
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    if (s.length > 60) s = s.slice(0, 60).replace(/-[^-]*$/, "");
    return s || "noticia";
  }

  function css() {
    var s = document.createElement("style");
    s.textContent =
      "html{scroll-behavior:smooth}" +
      "@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}" +
      "article.item{scroll-margin-top:1.2rem}" +
      ".pn-sumario{margin:0 0 .5rem;padding:.85rem 1rem .7rem;border:1px solid var(--rule,rgba(245,197,24,.35));border-radius:14px;background:rgba(245,197,24,.05)}" +
      ".pn-sumario-tit{margin:0 0 .45rem;font:800 .78rem 'Montserrat',sans-serif;letter-spacing:.1em;text-transform:uppercase;color:var(--gold,#F5C518)}" +
      ".pn-sumario ul{margin:0;padding:0;list-style:none}" +
      ".pn-sumario li{margin:.15rem 0}" +
      ".pn-sumario a{display:block;padding:.32rem .2rem;border-radius:8px;color:var(--body,#F3EEE4);text-decoration:none;font-size:1rem;line-height:1.35}" +
      ".pn-sumario a::before{content:'\\2022';color:var(--gold,#F5C518);margin-right:.5rem;font-weight:700}" +
      ".pn-sumario a:hover,.pn-sumario a:focus-visible{color:var(--gold,#F5C518);text-decoration:underline;outline:none}";
    document.head.appendChild(s);
  }

  function montar() {
    var usados = {};
    Array.prototype.forEach.call(document.querySelectorAll("[id]"), function (el) {
      usados[el.id] = 1;
    });

    Array.prototype.forEach.call(document.querySelectorAll("section.edition"), function (sec) {
      var itens = [];
      Array.prototype.forEach.call(sec.querySelectorAll("article.item"), function (art) {
        var h = art.querySelector("h2");
        if (!h) return;
        var id = art.id;
        if (!id) {
          var base = slug(h.textContent);
          id = base;
          var n = 2;
          while (usados[id]) { id = base + "-" + n; n++; }
          art.id = id;
        }
        usados[id] = 1;
        itens.push({ id: id, titulo: (h.textContent || "").replace(/\s+/g, " ").trim() });
      });

      if (itens.length < 2 || sec.querySelector(".pn-sumario")) return;

      var nav = document.createElement("nav");
      nav.className = "pn-sumario";
      nav.setAttribute("aria-label", "Manchetes desta edição");
      var tit = document.createElement("p");
      tit.className = "pn-sumario-tit";
      tit.textContent = "Nesta edição";
      nav.appendChild(tit);
      var ul = document.createElement("ul");
      itens.forEach(function (it) {
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = "#" + it.id;
        a.textContent = it.titulo;
        li.appendChild(a);
        ul.appendChild(li);
      });
      nav.appendChild(ul);

      var head = sec.querySelector(".edition-head");
      if (head && head.parentNode === sec) sec.insertBefore(nav, head.nextSibling);
      else sec.insertBefore(nav, sec.firstChild);
    });

    /* Quem chega com #<slug> na URL: os ids nasceram agora, então refaz o salto. */
    if (location.hash && location.hash.length > 1) {
      var alvo = null;
      try { alvo = document.querySelector(location.hash); } catch (e) { alvo = null; }
      if (alvo) setTimeout(function () { try { alvo.scrollIntoView(); } catch (e) {} }, 60);
    }
  }

  css();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", montar);
  else montar();
})();
