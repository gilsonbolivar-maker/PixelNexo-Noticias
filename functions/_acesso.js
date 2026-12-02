// Utilitários dos endpoints /api/* do PixelNexo Notícias (Cloudflare Pages Functions).
// Segunda camada de proteção: mesmo atrás do Cloudflare Access, a Function confere de novo o JWT
// (assinatura, validade, audiência, emissor) e se o e-mail é um dos dois do Gilson.

const DONO = "https://noticias.pixelnexo.com.br";
let cacheChaves = null;

export function json(obj, status = 200, extra = {}) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...extra },
  });
}

function b64url(s) {
  const b64 = s.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(s.length / 4) * 4, "=");
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function chaves(env, forcar) {
  if (!forcar && cacheChaves && Date.now() - cacheChaves.t < 3600e3) return cacheChaves.k;
  const r = await fetch(`https://${env.ACCESS_TEAM_DOMAIN}/cdn-cgi/access/certs`);
  if (!r.ok) throw new Error("certs");
  const k = (await r.json()).keys;
  cacheChaves = { t: Date.now(), k };
  return k;
}

export async function emailDoAccess(request, env) {
  const tok = request.headers.get("Cf-Access-Jwt-Assertion");
  if (!tok || !env.ACCESS_TEAM_DOMAIN || !env.ACCESS_AUD) return null;
  const p = tok.split(".");
  if (p.length !== 3) return null;
  try {
    const cab = JSON.parse(new TextDecoder().decode(b64url(p[0])));
    const carga = JSON.parse(new TextDecoder().decode(b64url(p[1])));
    if (cab.alg !== "RS256") return null;
    let ks = await chaves(env, false);
    let jwk = ks.find((k) => k.kid === cab.kid);
    if (!jwk) { ks = await chaves(env, true); jwk = ks.find((k) => k.kid === cab.kid); }
    if (!jwk) return null;
    const ch = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    const ok = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", ch, b64url(p[2]), new TextEncoder().encode(`${p[0]}.${p[1]}`));
    if (!ok) return null;
    const agora = Math.floor(Date.now() / 1000);
    if (typeof carga.exp !== "number" || carga.exp < agora) return null;
    if (typeof carga.nbf === "number" && carga.nbf > agora + 60) return null;
    const aud = Array.isArray(carga.aud) ? carga.aud : [carga.aud];
    if (!aud.includes(env.ACCESS_AUD)) return null;
    if (carga.iss !== `https://${env.ACCESS_TEAM_DOMAIN}`) return null;
    const email = typeof carga.email === "string" ? carga.email.toLowerCase() : null;
    const permitidos = (env.PN_EMAILS || "gilsonbolivar@gmail.com,gbolivarf@gmail.com")
      .split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
    return email && permitidos.includes(email) ? email : null;
  } catch {
    return null;
  }
}

// Origem: se vier o cabeçalho Origin, tem que ser o próprio site (defesa extra contra CSRF).
export function origemOk(request) {
  const o = request.headers.get("Origin");
  return !o || o === DONO || o === new URL(request.url).origin;
}

export async function vm(env, caminho, metodo = "GET", ms = 5000) {
  return fetch(env.PN_VM_URL + caminho, {
    method: metodo,
    headers: { "X-PN-Segredo": env.PN_SEGREDO },
    signal: AbortSignal.timeout(ms),
  });
}
