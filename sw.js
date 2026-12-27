// PixelNexo Notícias — service worker
// Páginas do boletim (index, AAAA-MM-DD.html) e edicoes.json: rede primeiro (sem cache HTTP), cache só se estiver offline.
// atualizar.js, manchetes.js e clima.json (botão Atualizar, manchetes clicáveis e previsão do tempo): rede primeiro.
// Fontes e ícones: cache primeiro. Áudio: rede primeiro.
const VERSION = "pn-v109-2026-12-27-manchetes";
const STATIC = [
  "./",
  "./index.html",
  "./edicoes.json",
  "./atualizar.js",
  "./manchetes.js",
  "./manifest.webmanifest",
  "./favicon.svg",
  "./favicon-32.png",
  "./apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-512-maskable.png",
  "./icons/icon.svg",
  "./fonts/montserrat-800.woff2",
  "./fonts/newsreader-600.woff2",
  "./fonts/sourcesans3-400.woff2",
  "./fonts/sourcesans3-400i.woff2",
  "./fonts/sourcesans3-600.woff2"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(VERSION).then((c) => c.addAll(STATIC)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("pn-") && k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // links externos passam direto
  if (url.pathname.startsWith("/api/")) return; // status e gatilho do botão Atualizar: sempre rede, nunca cache

  const isPage = req.mode === "navigate" || url.pathname.endsWith(".html") || url.pathname.endsWith("/edicoes.json") || url.pathname.endsWith("/atualizar.js") || url.pathname.endsWith("/manchetes.js") || url.pathname.endsWith("/clima.json");
  if (isPage) {
    event.respondWith(
      fetch(req, { cache: "no-store" })
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(VERSION).then((c) => {
              c.put(req, copy);
              if (url.pathname === "/" || url.pathname.endsWith("/index.html") || url.pathname.endsWith("/")) {
                c.put("./index.html", res.clone());
              }
            });
          }
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || (req.mode === "navigate" ? caches.match("./index.html").then((x) => x || caches.match("./")) : undefined)))
    );
    return;
  }

  // Vídeo (icons/videos/): o service worker não intercepta. O navegador pede pedaços (Range)
  // e o iPhone só toca vídeo com resposta parcial (206), que o cache não guarda.
  if (/\.(mp4|m4v|webm)$/i.test(url.pathname)) return;

  // Áudio: rede primeiro, para o boletim novo não ficar preso no cache.
  // Não entra no addAll do install (os MP3 são pesados). Se a rede falhar, usa cópia opcional.
  if (/\/audio\//.test(url.pathname)) {
    event.respondWith(
      fetch(req, { cache: "no-cache" }).then((res) => {
        if (res.status === 200) {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => caches.match(req))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); }
      return res;
    }))
  );
});

// Avisos (Web Push) das edições das 7h e das 14h. Quem envia é a VM (PixelNexo-Noticias-voz/push/enviar.js).
self.addEventListener("push", (event) => {
  let d = {};
  try { d = event.data ? event.data.json() : {}; } catch (e) { d = { body: event.data ? event.data.text() : "" }; }
  const title = d.title || "PixelNexo Notícias";
  event.waitUntil(self.registration.showNotification(title, {
    body: d.body || "Tem boletim novo de Caetité e região.",
    icon: "icons/icon-192.png",
    badge: "icons/icon-192.png",
    tag: d.tag || "pn-aviso",
    renotify: false,
    data: { url: d.url || "./" },
  }));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const alvo = new URL((event.notification.data && event.notification.data.url) || "./", self.registration.scope).href;
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((lista) => {
      for (const c of lista) {
        if (c.url.startsWith(self.registration.scope) && "focus" in c) {
          return c.navigate(alvo).then((w) => (w || c).focus()).catch(() => c.focus());
        }
      }
      return self.clients.openWindow(alvo);
    })
  );
});
