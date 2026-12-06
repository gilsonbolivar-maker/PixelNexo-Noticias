/* PixelNexo Notícias — botão "Atualizar notícias" + "Última atualização".
   Carregado por <script src="atualizar.js" defer> no index.html. Cria o próprio bloco e o próprio CSS,
   então sobrevive quando o Claude reescreve o index a cada edição.
   - GET  /api/status          (público)  hora e origem da última atualização, se tem busca rodando
   - POST /api/atualizar       (Access)   dispara a busca extra; sem login, passa por /api/atualizar/entrar
   O botão só aparece para o dono (6/12/2026, pedido do Gilson): flag "pn_dono" no localStorage.
   Liga: abrir /?dono=1, ou tocar 5 vezes seguidas na marca "PixelNexo Notícias" (funciona no PWA), ou voltar do login
   (/?atualizar=1). Desliga: /?dono=0 ou os mesmos 5 toques. A previsão do tempo aparece para todos. */
(function () {
  "use strict";
  var TZ = "America/Bahia";
  var elBtn, elUltima, elMsg, elDica;
  var rodando = false;        // servidor diz que tem busca rodando
  var minha = false;          // a busca em andamento foi disparada daqui
  var minhaDesde = 0;
  var timer = null;
  var FLAG = "pn_dono";

  function ehDono() { try { return localStorage.getItem(FLAG) === "1"; } catch (e) { return false; } }
  function gravarDono(v) { try { if (v) localStorage.setItem(FLAG, "1"); else localStorage.removeItem(FLAG); } catch (e) {} }
  function limparUrl() {
    if (window.history && history.replaceState) {
      var q = location.search.replace(/([?&])(dono|atualizar)=[^&]*(&|$)/g, function (m, a, k, b) { return b ? a : ""; });
      q = q.replace(/[?&]$/, "");
      history.replaceState(null, "", location.pathname + q + location.hash);
    }
  }
  /* 5 toques seguidos (em 4 s) na marca ligam/desligam o botão neste aparelho. Só visual: o disparo é protegido no servidor. */
  function gestoDono() {
    var w = document.querySelector(".wordmark");
    var alvo = w && w.parentNode ? w.parentNode : null;
    if (!alvo) return;
    alvo.style.touchAction = "manipulation";
    var n = 0, t0 = 0;
    alvo.addEventListener("click", function () {
      var agora = Date.now();
      if (agora - t0 > 4000) n = 0;
      if (n === 0) t0 = agora;
      n++;
      if (n >= 5) { n = 0; gravarDono(!ehDono()); location.reload(); }
    });
  }

  function css() {
    var s = document.createElement("style");
    s.textContent =
      ".pn-atu{margin-top:1rem;max-width:34rem}" +
      ".pn-atu-row{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem .75rem}" +
      ".pn-atu-btn{font:600 .98rem 'Source Sans 3',sans-serif;color:var(--bg,#16081F);background:var(--gold,#F5C518);" +
      "border:1px solid var(--gold,#F5C518);border-radius:999px;min-height:44px;padding:.4rem 1.15rem;cursor:pointer;" +
      "display:inline-flex;align-items:center;gap:.45rem}" +
      ".pn-atu-btn:hover,.pn-atu-btn:focus-visible{filter:brightness(1.08);outline:2px solid #F0D862;outline-offset:2px}" +
      ".pn-atu-btn[aria-busy=true]{opacity:.65;cursor:progress}" +
      ".pn-atu-btn svg{width:18px;height:18px;display:block}" +
      ".pn-atu-btn[aria-busy=true] svg{animation:pnGira 1.1s linear infinite}" +
      "@keyframes pnGira{to{transform:rotate(360deg)}}" +
      "@media (prefers-reduced-motion:reduce){.pn-atu-btn[aria-busy=true] svg{animation:none}}" +
      ".pn-atu-dica{font-size:.82rem;color:var(--muted,#C9C0B3);font-style:italic}" +
      ".pn-atu-ultima{margin:.55rem 0 0;font-size:.92rem;color:var(--body,#F3EEE4)}" +
      ".pn-atu-msg{margin:.35rem 0 0;font-size:.9rem;color:var(--gold,#F5C518);min-height:1.2em}" +
      ".pn-atu-msg.aviso{color:#F6D732;font-weight:600}" +
      ".pn-clima{margin:0 0 1.1rem;padding:.8rem .9rem .7rem;border:1px solid var(--rule,rgba(245,197,24,.35));border-radius:14px;background:rgba(245,197,24,.04)}" +
      ".pn-clima[hidden]{display:none}" +
      ".pn-clima-top{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:.2rem .8rem;margin-bottom:.55rem}" +
      ".pn-clima-tit{margin:0;font:800 .78rem 'Montserrat',sans-serif;letter-spacing:.1em;text-transform:uppercase;color:var(--gold,#F5C518)}" +
      ".pn-clima-hora{font-size:.8rem;color:var(--muted,#C9C0B3)}" +
      ".pn-clima-dias{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:.3rem}" +
      "@media (max-width:480px){.pn-clima{padding:.7rem .55rem .6rem}.pn-clima-dia{padding:.4rem .1rem}.pn-clima-nome{font-size:.68rem}.pn-clima-ico{font-size:1.2rem}.pn-clima-t{font-size:.84rem}.pn-clima-cond{font-size:.64rem}.pn-clima-chuva{font-size:.68rem}}" +
      ".pn-clima-dia{text-align:center;padding:.45rem .2rem;border-radius:10px;border:1px solid transparent;color:var(--body,#F3EEE4)}" +
      ".pn-clima-dia.hoje{border-color:var(--gold,#F5C518);background:rgba(245,197,24,.09)}" +
      ".pn-clima-nome{font-size:.76rem;font-weight:600;text-transform:uppercase;letter-spacing:.05em;color:var(--muted,#C9C0B3)}" +
      ".pn-clima-dia.hoje .pn-clima-nome{color:var(--gold,#F5C518)}" +
      ".pn-clima-ico{font-size:1.45rem;line-height:1.5}" +
      ".pn-clima-t{font-size:.95rem;font-weight:600}.pn-clima-t small{font-weight:400;color:var(--muted,#C9C0B3)}" +
      ".pn-clima-cond{font-size:.72rem;color:var(--muted,#C9C0B3);min-height:2em;line-height:1.15}" +
      ".pn-clima-chuva{font-size:.78rem;color:#9fd0ff}" +
      ".pn-clima-fonte{margin:.5rem 0 0;font-size:.74rem;color:var(--muted,#C9C0B3)}" +
      ".pn-clima-fonte a{color:var(--gold,#F5C518)}"+ ".pn-novas{position:fixed;top:0;left:0;right:0;z-index:80;display:flex;justify-content:center;padding:.45rem .7rem;background:var(--gold,#F5C518);box-shadow:0 2px 10px rgba(0,0,0,.28)}"+ ".pn-novas-btn{font:700 1rem 'Source Sans 3',sans-serif;color:var(--bg,#16081F);background:transparent;border:0;min-height:44px;padding:.2rem .8rem;cursor:pointer}";
    document.head.appendChild(s);
  }

  function montar() {
    var host = document.querySelector("header.masthead") || document.body;
    var bloco = document.createElement("div");
    bloco.className = "pn-atu";
    bloco.id = "pn-atualizar";
    bloco.innerHTML =
      '<div class="pn-atu-row">' +
      '<button type="button" class="pn-atu-btn" id="pn-atu-btn">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/></svg>' +
      '<span>Atualizar notícias</span></button>' +
      '<span class="pn-atu-dica">clique para ver se tem novidade</span></div>' +
      '<p class="pn-atu-ultima" id="pn-atu-ultima">Última atualização: …</p>' +
      '<p class="pn-atu-msg" id="pn-atu-msg" role="status" aria-live="polite"></p>';
    var lb = host.querySelector(".listen-bar");
    if (lb && lb.parentNode === host) lb.insertAdjacentElement("afterend", bloco); else host.appendChild(bloco);
    elBtn = bloco.querySelector("#pn-atu-btn");
    elUltima = bloco.querySelector("#pn-atu-ultima");
    elMsg = bloco.querySelector("#pn-atu-msg");
    elBtn.addEventListener("click", function () { clicar(false); });
  }

  function msg(t, aviso) { elMsg.textContent = t || ""; elMsg.className = "pn-atu-msg" + (aviso ? " aviso" : ""); }

  function fmt(d, o) { return new Intl.DateTimeFormat("pt-BR", Object.assign({ timeZone: TZ }, o)).format(d); }
  function diaBahia(d) { return fmt(d, { year: "numeric", month: "2-digit", day: "2-digit" }); }

  function textoUltima(u, agoraUtc) {
    if (!u || !u.fim_utc) return "Última atualização: ainda sem registro";
    var d = new Date(u.fim_utc);
    var agora = agoraUtc ? new Date(agoraUtc) : new Date();
    var hhmm = fmt(d, { hour: "2-digit", minute: "2-digit", hour12: false });
    var quando;
    if (diaBahia(d) === diaBahia(agora)) quando = "às " + hhmm;
    else if (diaBahia(d) === diaBahia(new Date(agora.getTime() - 864e5))) quando = "ontem às " + hhmm;
    else quando = "em " + fmt(d, { day: "2-digit", month: "2-digit" }) + " às " + hhmm;
    return u.automatica ? "Última atualização automática " + quando : "Última atualização: " + quando + ", por você";
  }

  function pintarEstado() {
    var ocupado = rodando;
    elBtn.setAttribute("aria-busy", ocupado ? "true" : "false");
    elBtn.querySelector("span").textContent = ocupado ? "Buscando notícias…" : "Atualizar notícias";
  }

  function buscarStatus() {
    return fetch("/api/status?t=" + Date.now(), { cache: "no-store", credentials: "omit" })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d || !d.ok) { elUltima.textContent = "Última atualização: indisponível agora"; return d; }
        var antes = rodando;
        // logo depois de disparar, o cache da borda pode atrasar o "rodando": espera 30 s antes de aceitar false
        if (minha && !d.rodando && Date.now() - minhaDesde < 30000) d.rodando = true;
        rodando = !!d.rodando;
        elUltima.textContent = textoUltima(d.ultima, d.agora_utc);
        pintarEstado();
        if (antes && !rodando) terminou(d);
        if (rodando) { if (!minha) msg("Tem uma busca rodando agora…"); agendar(15000); }
        else if (!minha) { agendar(120000); }
        return d;
      })
      .catch(function () { elUltima.textContent = "Última atualização: indisponível agora"; agendar(120000); });
  }

  function agendar(ms) { clearTimeout(timer); timer = setTimeout(buscarStatus, ms); }

  function terminou(d) {
    var n = d.ultima && d.ultima.novas;
    if (minha) {
      minha = false;
      if (n > 0) { msg(n + (n === 1 ? " notícia nova" : " notícias novas") + " no topo. Atualizando a página…"); setTimeout(function () { location.reload(); }, 2500); }
      else msg("Busca concluída: sem novidade por enquanto.");
    } else {
      msg("A busca terminou.");
      if (n > 0) setTimeout(function () { location.reload(); }, 2500);
    }
  }

  function irParaLogin() {
    msg("Vou te levar ao login (e-mail + código). Depois a busca começa sozinha…");
    setTimeout(function () { location.href = "/api/atualizar/entrar"; }, 900);
  }

  function clicar(automatico) {
    if (rodando) { msg("Já tem uma busca rodando", true); return; }
    msg("Pedindo a busca…");
    elBtn.setAttribute("aria-busy", "true");
    fetch("/api/atualizar", {
      method: "POST", credentials: "same-origin", redirect: "manual", cache: "no-store",
      headers: { "Accept": "application/json", "X-PN": "1" },
    }).then(function (r) {
      if (r.type === "opaqueredirect" || r.status === 0 || r.status === 302 || r.status === 401) throw new Error("login");
      return r.json().then(function (d) { return { s: r.status, d: d || {} }; }, function () { throw new Error("login"); });
    }).then(function (x) {
      if (x.s === 202) {
        minha = true; minhaDesde = Date.now(); rodando = true; pintarEstado();
        msg("Busca iniciada. Leva alguns minutos; eu aviso aqui quando terminar.");
        agendar(8000);
      } else if (x.s === 409) {
        rodando = true; pintarEstado(); msg("Já tem uma busca rodando", true); agendar(15000);
      } else if (x.s === 429) {
        pintarEstado(); var m = Math.max(1, Math.ceil((x.d.espera_s || 60) / 60));
        msg("Já teve uma busca há pouco. Tente de novo em " + m + " min.", true);
      } else if (x.s === 403) {
        if (automatico) { pintarEstado(); msg("Este e-mail não tem permissão para atualizar.", true); } else irParaLogin();
      } else { pintarEstado(); msg(x.d.mensagem || "Não consegui iniciar a busca. Tente de novo.", true); }
    }).catch(function () {
      pintarEstado();
      if (automatico) msg("Não consegui entrar. Clique em Atualizar notícias de novo.", true);
      else irParaLogin();
    });
  }


  /* ---- Quadro fixo da previsão do tempo (clima.json, atualizado pelo edicao.sh a cada edição) ---- */
  var WMO = {
    0: ["☀️", "Céu limpo"], 1: ["🌤️", "Quase sem nuvens"], 2: ["⛅", "Parcialmente nublado"], 3: ["☁️", "Nublado"],
    45: ["🌫️", "Neblina"], 48: ["🌫️", "Neblina"], 51: ["🌦️", "Garoa fraca"], 53: ["🌦️", "Garoa"], 55: ["🌦️", "Garoa forte"],
    56: ["🌦️", "Garoa gelada"], 57: ["🌦️", "Garoa gelada"], 61: ["🌧️", "Chuva fraca"], 63: ["🌧️", "Chuva"], 65: ["🌧️", "Chuva forte"],
    66: ["🌧️", "Chuva gelada"], 67: ["🌧️", "Chuva gelada"], 80: ["🌦️", "Pancadas fracas"], 81: ["🌧️", "Pancadas de chuva"],
    82: ["⛈️", "Pancadas fortes"], 95: ["⛈️", "Trovoadas"], 96: ["⛈️", "Trovoadas com granizo"], 99: ["⛈️", "Trovoadas com granizo"]
  };
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function nomeDia(iso, i, hoje) {
    if (iso === hoje) return "Hoje";
    var d = new Date(iso + "T12:00:00Z");
    var a = new Date(hoje + "T12:00:00Z");
    if (Math.round((d - a) / 864e5) === 1) return "Amanhã";
    return new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC", weekday: "short" }).format(d).replace(".", "");
  }
  function pintarClima(c) {
    if (!c || !c.dias || !c.dias.length) return;
    var q = document.getElementById("pn-clima");
    if (!q) {
      q = document.createElement("section");
      q.id = "pn-clima"; q.className = "pn-clima"; q.setAttribute("aria-label", "Previsão do tempo em Caetité");
      var page = document.querySelector(".page") || document.body;
      page.insertBefore(q, page.firstChild);
    }
    var hojeBahia = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
    var dias = c.dias.filter(function (d) { return d.data >= hojeBahia; });
    if (!dias.length) dias = c.dias;
    var html = "";
    dias.slice(0, 5).forEach(function (d, i) {
      var w = WMO[d.codigo] || ["🌡️", "—"];
      html += '<div class="pn-clima-dia' + (d.data === hojeBahia ? " hoje" : "") + '">' +
        '<div class="pn-clima-nome">' + esc(nomeDia(d.data, i, hojeBahia)) + "</div>" +
        '<div class="pn-clima-ico" aria-hidden="true">' + w[0] + "</div>" +
        '<div class="pn-clima-t">' + d.max + "° <small>" + d.min + "°</small></div>" +
        '<div class="pn-clima-cond">' + esc(w[1]) + "</div>" +
        '<div class="pn-clima-chuva">' + (d.chuva == null ? "" : "chuva " + d.chuva + "%") + "</div></div>";
    });
    var f = c.fonte || {};
    q.innerHTML =
      '<div class="pn-clima-top"><h2 class="pn-clima-tit">Previsão do tempo · ' + esc(c.local || "Caetité, BA") + "</h2>" +
      '<span class="pn-clima-hora">' + (c.agora ? "agora " + c.agora.temp + "° · " : "") + "Atualizado às " + esc(c.atualizado_hhmm || "") + "</span></div>" +
      '<div class="pn-clima-dias">' + html + "</div>" +
      '<p class="pn-clima-fonte">Máxima e mínima do dia e chance de chuva. Fonte: <a href="' + esc(f.url || "https://open-meteo.com/") +
      '" target="_blank" rel="noopener">' + esc(f.nome || "Open-Meteo") + "</a></p>";
  }
  function carregarClima() {
    fetch("clima.json?t=" + Date.now(), { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error("sem clima"); return r.json(); })
      .then(pintarClima)
      .catch(function () {});
  }

  function iniciar() {
    if (document.getElementById("pn-atualizar")) return;
    var auto = /[?&]atualizar=1(&|$)/.test(location.search);
    var donoUrl = (location.search.match(/[?&]dono=([01])(&|$)/) || [])[1];
    if (donoUrl === "1" || auto) gravarDono(true);   // voltou do login do Access ou abriu /?dono=1
    else if (donoUrl === "0") gravarDono(false);
    if (donoUrl || auto) limparUrl();
    css(); carregarClima(); gestoDono();
    if (ehDono()) {
      montar(); pintarEstado();
      buscarStatus().then(function () { if (auto) clicar(true); });
    }
    iniciarChecagemPagina();
  }

  /* A página/PWA aberta não recarregava sozinha quando saía edição nova.
     O puxar para baixo atualizava; agora também checa ao voltar o foco,
     a cada 3 minutos, e na troca do service worker. */
  var stampAtual = "";
  var checandoPagina = false;
  var ultimaChecagem = 0;
  var timerPagina = null;
  var INTERVALO_PAGINA = 180000;

  function stampDaPagina(html) {
    var dia = (html.match(/data-dia="([^"]+)"/) || [])[1] || "";
    var eds = [];
    var re = /id="(edicao-[^"]+)"/g, m;
    while ((m = re.exec(html))) eds.push(m[1]);
    var n = (html.match(/<article\b/g) || []).length;
    return dia + "|" + eds.join(",") + "|" + n;
  }

  function audioTocando() {
    var a = document.querySelectorAll("audio");
    for (var i = 0; i < a.length; i++) {
      if (!a[i].paused && !a[i].ended) return true;
    }
    return false;
  }

  function mostrarFaixaNovas() {
    if (document.getElementById("pn-novas")) return;
    var b = document.createElement("div");
    b.id = "pn-novas";
    b.className = "pn-novas";
    b.setAttribute("role", "status");
    b.innerHTML = '<button type="button" class="pn-novas-btn" id="pn-novas-btn">Novas notícias</button>';
    document.body.appendChild(b);
    document.getElementById("pn-novas-btn").addEventListener("click", function () { location.reload(); });
  }

  function aplicarNovas() {
    if (audioTocando()) { mostrarFaixaNovas(); return; }
    if (elMsg) msg("Novas notícias. Atualizando a página…");
    setTimeout(function () { location.reload(); }, 700);
  }

  function checarPagina() {
    if (checandoPagina) return;
    if (document.visibilityState && document.visibilityState !== "visible") return;
    if (Date.now() - ultimaChecagem < 12000) return;
    ultimaChecagem = Date.now();
    checandoPagina = true;
    fetch(location.pathname + "?t=" + Date.now(), { cache: "no-store", credentials: "same-origin" })
      .then(function (r) { if (!r.ok) throw new Error("pagina"); return r.text(); })
      .then(function (html) {
        var novo = stampDaPagina(html);
        if (!stampAtual) stampAtual = stampDaPagina(document.documentElement.outerHTML);
        if (novo && stampAtual && novo !== stampAtual) aplicarNovas();
      })
      .catch(function () {})
      .then(function () { checandoPagina = false; });
  }

  function agendarPagina() {
    clearTimeout(timerPagina);
    timerPagina = setTimeout(function () { checarPagina(); agendarPagina(); }, INTERVALO_PAGINA);
  }

  function iniciarChecagemPagina() {
    stampAtual = stampDaPagina(document.documentElement.outerHTML);
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "visible") checarPagina();
    });
    window.addEventListener("focus", function () { checarPagina(); });
    setTimeout(checarPagina, 4000);
    agendarPagina();
    if ("serviceWorker" in navigator && navigator.serviceWorker.controller) {
      navigator.serviceWorker.addEventListener("controllerchange", function () { aplicarNovas(); });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();
