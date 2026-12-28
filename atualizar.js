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
      ".pn-clima{margin:0 0 1.1rem;padding:.8rem .9rem .75rem;border:1px solid var(--rule,rgba(245,197,24,.35));border-radius:16px;background:linear-gradient(155deg,rgba(245,197,24,.10),rgba(245,197,24,.025) 52%,rgba(150,90,210,.12))}" +
      ".pn-clima[hidden]{display:none}" +
      ".pn-clima-top{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:.15rem .8rem;margin-bottom:.55rem}" +
      ".pn-clima-tit{margin:0;font:800 .78rem 'Montserrat',sans-serif;letter-spacing:.1em;text-transform:uppercase;color:var(--gold,#F5C518)}" +
      ".pn-clima-hora{font-size:.78rem;color:var(--muted,#C9C0B3)}" +
      ".pn-cl-agora{display:flex;align-items:center;gap:.75rem}" +
      ".pn-cl-ico{font-size:2.7rem;line-height:1;flex:none}" +
      ".pn-cl-temp{font:800 2.7rem/1 'Montserrat',sans-serif;color:var(--body,#F3EEE4);flex:none}" +
      ".pn-cl-txt{min-width:0}" +
      ".pn-cl-cond{font-size:1rem;font-weight:700;color:var(--body,#F3EEE4);line-height:1.2}" +
      ".pn-cl-sub{font-size:.8rem;color:var(--muted,#C9C0B3);line-height:1.35;margin-top:.1rem}" +
      ".pn-cl-sub b{color:var(--gold,#F5C518);font-weight:700}" +
      ".pn-cl-chips{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.35rem;margin:.7rem 0 .55rem}" +
      "@media (min-width:560px){.pn-cl-chips{grid-template-columns:repeat(4,minmax(0,1fr))}}" +
      ".pn-cl-chip{display:flex;align-items:center;gap:.45rem;padding:.38rem .55rem;border-radius:10px;background:rgba(255,255,255,.045);border:1px solid rgba(245,197,24,.12);min-width:0}" +
      ".pn-cl-chip i{font-style:normal;font-size:1.15rem;line-height:1;flex:none}" +
      ".pn-cl-chip span{display:block;font-size:.66rem;letter-spacing:.04em;text-transform:uppercase;color:var(--muted,#C9C0B3);line-height:1.1}" +
      ".pn-cl-chip strong{display:block;font-size:.88rem;font-weight:700;color:var(--body,#F3EEE4);line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
      ".pn-clima-dias{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:.3rem}" +
      "@media (max-width:480px){.pn-clima{padding:.7rem .6rem .65rem}.pn-clima-dia{padding:.4rem .1rem}.pn-clima-nome{font-size:.68rem}.pn-clima-ico{font-size:1.2rem}.pn-clima-t{font-size:.84rem}.pn-clima-chuva{font-size:.68rem}.pn-cl-ico,.pn-cl-temp{font-size:2.3rem}}" +
      ".pn-clima-dia{text-align:center;padding:.4rem .2rem;border-radius:10px;border:1px solid transparent;color:var(--body,#F3EEE4)}" +
      ".pn-clima-dia.hoje{border-color:var(--gold,#F5C518);background:rgba(245,197,24,.09)}" +
      ".pn-clima-nome{font-size:.74rem;font-weight:600;text-transform:uppercase;letter-spacing:.05em;color:var(--muted,#C9C0B3)}" +
      ".pn-clima-dia.hoje .pn-clima-nome{color:var(--gold,#F5C518)}" +
      ".pn-clima-ico{font-size:1.4rem;line-height:1.45}" +
      ".pn-clima-t{font-size:.93rem;font-weight:700}.pn-clima-t small{font-weight:400;color:var(--muted,#C9C0B3)}" +
      ".pn-clima-chuva{font-size:.76rem;color:#9fd0ff;min-height:1.1em}" +
      ".pn-cl-det{margin-top:.55rem;border-top:1px solid rgba(245,197,24,.18)}" +
      ".pn-cl-det>summary{list-style:none;cursor:pointer;min-height:44px;display:flex;align-items:center;justify-content:center;gap:.4rem;font:700 .86rem 'Source Sans 3',sans-serif;color:var(--gold,#F5C518);-webkit-tap-highlight-color:transparent}" +
      ".pn-cl-det>summary::-webkit-details-marker{display:none}" +
      ".pn-cl-det>summary::after{content:'▾';font-size:.9rem;transition:transform .2s}" +
      ".pn-cl-det[open]>summary::after{transform:rotate(180deg)}" +
      ".pn-cl-det>summary:focus-visible{outline:2px solid #F0D862;outline-offset:2px;border-radius:8px}" +
      ".pn-cl-h3{margin:.35rem 0 .35rem;font:800 .7rem 'Montserrat',sans-serif;letter-spacing:.1em;text-transform:uppercase;color:var(--gold,#F5C518)}" +
      ".pn-cl-horas{display:flex;gap:.3rem;overflow-x:auto;padding-bottom:.35rem;scrollbar-width:thin;-webkit-overflow-scrolling:touch}" +
      ".pn-cl-h{flex:0 0 3.6rem;text-align:center;padding:.35rem .1rem;border-radius:10px;background:rgba(255,255,255,.045);color:var(--body,#F3EEE4)}" +
      ".pn-cl-h b{display:block;font-size:.72rem;font-weight:600;color:var(--muted,#C9C0B3)}" +
      ".pn-cl-h em{display:block;font-style:normal;font-size:1.25rem;line-height:1.5}" +
      ".pn-cl-h strong{display:block;font-size:.9rem}" +
      ".pn-cl-h small{display:block;font-size:.68rem;color:#9fd0ff;min-height:1em}" +
      ".pn-cl-sol{display:flex;flex-wrap:wrap;gap:.3rem 1.1rem;margin:.55rem 0 .1rem;font-size:.86rem;color:var(--body,#F3EEE4)}" +
      ".pn-cl-lista{display:grid;gap:.2rem}" +
      ".pn-cl-lin{display:grid;grid-template-columns:3.1rem 1.7rem minmax(0,1fr) auto;align-items:center;gap:.4rem;padding:.32rem .45rem;border-radius:9px;background:rgba(255,255,255,.035);font-size:.84rem;color:var(--body,#F3EEE4)}" +
      ".pn-cl-lin.hoje{background:rgba(245,197,24,.09);box-shadow:inset 0 0 0 1px var(--gold,#F5C518)}" +
      ".pn-cl-lin b{font-size:.74rem;text-transform:uppercase;letter-spacing:.05em;color:var(--muted,#C9C0B3)}" +
      ".pn-cl-lin.hoje b{color:var(--gold,#F5C518)}" +
      ".pn-cl-lin em{font-style:normal;font-size:1.25rem;text-align:center}" +
      ".pn-cl-lin span{font-size:.74rem;color:var(--muted,#C9C0B3);min-width:0}" +
      ".pn-cl-lin span u{text-decoration:none;color:#9fd0ff}" +
      ".pn-cl-lin strong{font-size:.9rem;white-space:nowrap}.pn-cl-lin strong small{font-weight:400;color:var(--muted,#C9C0B3)}" +
      ".pn-clima-fonte{margin:.45rem 0 0;font-size:.72rem;color:var(--muted,#C9C0B3)}" +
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
  function ok(v) { return typeof v === "number" && isFinite(v); }
  function fnum(v, d) { return v.toLocaleString("pt-BR", { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
  function dirVento(g) { return ok(g) ? ["N", "NE", "L", "SE", "S", "SO", "O", "NO"][Math.round(g / 45) % 8] : ""; }
  function nivelUv(u) { return u < 3 ? "baixo" : u < 6 ? "moderado" : u < 8 ? "alto" : u < 11 ? "muito alto" : "extremo"; }
  function hhmmIso(t) { return typeof t === "string" ? t.slice(11, 16) : ""; }
  function iconeClima(cod, noite) {
    if (noite && (cod === 0 || cod === 1)) return "🌙";
    if (noite && cod === 2) return "☁️";
    return (WMO[cod] || ["🌡️"])[0];
  }
  function chipClima(ico, rot, val) {
    return '<div class="pn-cl-chip"><i aria-hidden="true">' + ico + "</i><div><span>" + rot + "</span><strong>" + val + "</strong></div></div>";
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
    var a = c.agora || {};
    var hoje = dias[0] && dias[0].data === hojeBahia ? dias[0] : null;
    var noite = a.dia === 0;
    var h = "";

    /* resumo: agora */
    if (ok(a.temp)) {
      var w0 = WMO[a.codigo] || ["🌡️", "—"];
      var sub = [];
      if (ok(a.sensacao)) sub.push("Sensação <b>" + a.sensacao + "°</b>");
      if (hoje) sub.push("Máx <b>" + hoje.max + "°</b> · Mín <b>" + hoje.min + "°</b>");
      h += '<div class="pn-cl-agora"><div class="pn-cl-ico" aria-hidden="true">' + iconeClima(a.codigo, noite) + "</div>" +
        '<div class="pn-cl-temp" aria-label="Agora ' + a.temp + ' graus">' + a.temp + "°</div>" +
        '<div class="pn-cl-txt"><div class="pn-cl-cond">' + esc(w0[1]) + '</div><div class="pn-cl-sub">' + sub.join(" · ") + "</div></div></div>";
    }
    /* chips */
    var chips = "";
    if (ok(a.umidade)) chips += chipClima("💧", "Umidade", a.umidade + "%");
    if (ok(a.vento)) chips += chipClima("💨", "Vento", Math.round(a.vento) + " km/h " + dirVento(a.direcao));
    if (hoje && hoje.chuva != null) chips += chipClima("☔", "Chuva hoje", hoje.chuva + "%" + (ok(hoje.chuva_mm) ? " · " + fnum(hoje.chuva_mm, 1) + " mm" : ""));
    if (hoje && ok(hoje.uv)) chips += chipClima("☀️", "Índice UV", fnum(hoje.uv, 1) + " · " + nivelUv(hoje.uv));
    if (chips) h += '<div class="pn-cl-chips">' + chips + "</div>";

    /* próximos 5 dias (compacto) */
    var mini = "";
    dias.slice(0, 5).forEach(function (d) {
      var w = WMO[d.codigo] || ["🌡️", "—"];
      mini += '<div class="pn-clima-dia' + (d.data === hojeBahia ? " hoje" : "") + '" title="' + esc(w[1]) + '">' +
        '<div class="pn-clima-nome">' + esc(nomeDia(d.data, 0, hojeBahia)) + "</div>" +
        '<div class="pn-clima-ico" aria-hidden="true">' + w[0] + "</div>" +
        '<div class="pn-clima-t">' + d.max + "° <small>" + d.min + "°</small></div>" +
        '<div class="pn-clima-chuva">' + (d.chuva == null ? "" : "☔ " + d.chuva + "%") + "</div></div>";
    });
    h += '<div class="pn-clima-dias">' + mini + "</div>";

    /* detalhes expansíveis: próximas horas, sol, 7 dias */
    var det = "";
    if (c.horas && c.horas.length) {
      var hs = "";
      c.horas.forEach(function (x) {
        hs += '<div class="pn-cl-h"><b>' + esc(x.h) + 'h</b><em aria-hidden="true">' + iconeClima(x.c, x.n) + "</em><strong>" + x.t + "°</strong>" +
          "<small>" + (x.p ? x.p + "%" : "") + "</small></div>";
      });
      det += '<h3 class="pn-cl-h3">Próximas horas</h3><div class="pn-cl-horas">' + hs + "</div>";
    }
    if (hoje && (hoje.nasce || hoje.poe)) {
      det += '<div class="pn-cl-sol">' + (hoje.nasce ? "<span>🌅 Nascer do sol <b>" + esc(hoje.nasce) + "</b></span>" : "") +
        (hoje.poe ? "<span>🌇 Pôr do sol <b>" + esc(hoje.poe) + "</b></span>" : "") + "</div>";
    }
    var lin = "";
    dias.slice(0, 7).forEach(function (d) {
      var w = WMO[d.codigo] || ["🌡️", "—"];
      var info = [esc(w[1])];
      var ex = [];
      if (d.chuva != null) ex.push("<u>☔ " + d.chuva + "%" + (ok(d.chuva_mm) && d.chuva_mm > 0 ? " · " + fnum(d.chuva_mm, 1) + " mm" : "") + "</u>");
      if (ok(d.uv)) ex.push("UV " + fnum(d.uv, 0));
      if (ok(d.vento_max)) ex.push("💨 " + Math.round(d.vento_max));
      lin += '<div class="pn-cl-lin' + (d.data === hojeBahia ? " hoje" : "") + '"><b>' + esc(nomeDia(d.data, 0, hojeBahia)) + "</b><em aria-hidden=\"true\">" + w[0] + "</em>" +
        "<span>" + info.join("") + (ex.length ? "<br>" + ex.join(" · ") : "") + "</span><strong>" + d.max + "° <small>" + d.min + "°</small></strong></div>";
    });
    det += '<h3 class="pn-cl-h3">Próximos dias</h3><div class="pn-cl-lista">' + lin + "</div>";
    h += '<details class="pn-cl-det"' + (q.querySelector("details[open]") ? " open" : "") + "><summary>Ver detalhes</summary>" + det + "</details>";

    var f = c.fonte || {};
    q.innerHTML =
      '<div class="pn-clima-top"><h2 class="pn-clima-tit">Previsão do tempo · ' + esc(c.local || "Caetité, BA") + "</h2>" +
      '<span class="pn-clima-hora">Atualizado às ' + esc(c.atualizado_hhmm || "") + "</span></div>" + h +
      '<p class="pn-clima-fonte">Vento em km/h (direção de onde sopra). Fonte: <a href="' + esc(f.url || "https://open-meteo.com/") +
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


/* Manchetes clicáveis (27/12/2026, pedido do Gilson): âncora por notícia + sumário "Nesta edição".
   Este bloco mora no fim do atualizar.js, e não num arquivo novo, porque o build da Cloudflare
   copia só os arquivos conhecidos do repositório — arquivo .js novo na raiz não vai para o ar
   (o manchetes.js separado devolveu 404 em noticias.pixelnexo.com.br). Como o index.html já
   carrega o atualizar.js em toda edição, o bloco abaixo roda junto, sem tag nova. */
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


/* Contagem invisível de acessos (27/12/2026, pedido do Gilson): um sinal discreto no carregamento
   da página avisa a VM (pela Function /api/visita) que alguém abriu o boletim, para ele poder
   perguntar "quantas pessoas acessaram hoje". Condição expressa dele: NADA aparece na página —
   este bloco não cria elemento, não muda texto nem layout; só envia o sinal. Um sinal por sessão
   e página (sessionStorage); a VM ainda deduplica o mesmo visitante por 30 min. O bloco mora no
   fim do atualizar.js pelo mesmo motivo das manchetes clicáveis: arquivo .js novo na raiz não
   é copiado pelo build da Cloudflare. */
(function () {
  "use strict";
  try {
    var chave = "pn-visita:" + location.pathname;
    if (sessionStorage.getItem(chave)) return;
    sessionStorage.setItem(chave, "1");
    var sec = document.querySelector("section.edition");
    var corpo = JSON.stringify({
      pagina: location.pathname || "/",
      edicao: sec ? sec.id || "" : "",
      ancora: location.hash ? location.hash.slice(1, 120) : ""
    });
    if (navigator.sendBeacon) {
      navigator.sendBeacon("/api/visita", new Blob([corpo], { type: "application/json" }));
    } else {
      fetch("/api/visita", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: corpo,
        keepalive: true,
        credentials: "omit"
      }).catch(function () {});
    }
  } catch (e) {}
})();

/* Canal oficial no WhatsApp (28/12/2026, pedido do Gilson): convite permanente e discreto
   para o canal do PixelNexo Notícias, só na página inicial. O bloco mora no fim do
   atualizar.js pelo mesmo motivo das manchetes clicáveis e da contagem invisível:
   arquivo .js novo na raiz não é copiado pelo build da Cloudflare. A faixa entra no
   rodapé, depois da navegação do arquivo e antes do contato, para não empurrar as
   edições. Quem posta dentro do canal é o Gilson, pelo WhatsApp dele. */
(function () {
  "use strict";

  var URL_CANAL = "https://whatsapp.com/channel/0029VbEunkJICVfuXq2DfK0L";

  function ehPaginaInicial() {
    var p = location.pathname || "/";
    return p === "/" || p.endsWith("/index.html");
  }

  function css() {
    if (document.getElementById("pn-canal-whatsapp-css")) return;
    var s = document.createElement("style");
    s.id = "pn-canal-whatsapp-css";
    s.textContent =
      ".pn-canal-whatsapp{margin:1rem 0 0}" +
      ".pn-canal-link{display:flex;align-items:center;gap:.75rem;padding:.85rem 1rem;border:1px solid var(--rule,rgba(245,197,24,.35));border-radius:14px;background:rgba(245,197,24,.05);color:var(--body,#F3EEE4);text-decoration:none}" +
      ".pn-canal-link:hover,.pn-canal-link:focus-visible{border-color:var(--gold,#F5C518);background:rgba(245,197,24,.09);outline:none}" +
      ".pn-canal-link svg{flex:0 0 auto;width:27px;height:27px;color:var(--gold,#F5C518)}" +
      ".pn-canal-texto{display:block;min-width:0}" +
      ".pn-canal-texto strong{display:block;font:800 .92rem 'Montserrat',sans-serif;letter-spacing:.01em;color:var(--ink,#fff)}" +
      ".pn-canal-texto small{display:block;margin-top:.16rem;font-size:.93rem;line-height:1.35;color:var(--muted,#C9C0B3)}" +
      ".pn-canal-seta{margin-left:auto;color:var(--gold,#F5C518);font-size:1.65rem;line-height:1}";
    document.head.appendChild(s);
  }

  function montar() {
    if (!ehPaginaInicial() || document.getElementById("pn-canal-whatsapp")) return;
    css();

    var aside = document.createElement("aside");
    aside.id = "pn-canal-whatsapp";
    aside.className = "pn-canal-whatsapp";
    aside.setAttribute("aria-label", "Canal oficial do PixelNexo Notícias no WhatsApp");
    aside.innerHTML =
      '<a class="pn-canal-link" href="' + URL_CANAL + '" target="_blank" rel="noopener">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.7-.3-1.4-.7-2-1.3-.6-.5-1-1.1-1.4-1.8-.1-.2 0-.4.1-.5l.4-.5.3-.4v-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.6.6-.9 1.4-.9 2.2.1.9.4 1.8 1 2.6 1.1 1.6 2.5 2.9 4.2 3.7 1.6.6 2.2.7 2.9.6.6-.1 1.4-.6 1.6-1.2.2-.5.2-1 .1-1.1l-.6-.2z"/></svg>' +
      '<span class="pn-canal-texto"><strong>Siga o PixelNexo Notícias no WhatsApp</strong>' +
      '<small>Receba as edições no canal oficial</small></span>' +
      '<span class="pn-canal-seta" aria-hidden="true">›</span></a>';

    var arquivo = document.querySelector(".archive-nav");
    var contato = document.getElementById("contato");
    if (arquivo && arquivo.parentNode) arquivo.parentNode.insertBefore(aside, arquivo.nextSibling);
    else if (contato && contato.parentNode) contato.parentNode.insertBefore(aside, contato);
    else {
      var pagina = document.querySelector(".page") || document.body;
      if (pagina) pagina.appendChild(aside);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", montar);
  else montar();
})();
