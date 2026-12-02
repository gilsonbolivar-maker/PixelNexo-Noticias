// POST /api/atualizar — dispara a busca extra (a mesma do /atualizar do Jarvis).
// Atrás do Cloudflare Access (só os dois e-mails do Gilson) + JWT conferido aqui + segredo na VM.
import { json, emailDoAccess, origemOk, vm } from "./../_acesso.js";

export async function onRequestPost({ request, env }) {
  if (!origemOk(request)) return json({ ok: false, erro: "origem" }, 403);
  const email = await emailDoAccess(request, env);
  if (!email) return json({ ok: false, erro: "nao_autorizado" }, 403);
  try {
    const r = await vm(env, "/atualizar", "POST", 8000);
    const d = await r.json().catch(() => ({}));
    return json({ ok: r.status === 202, codigo: r.status, ...d }, r.status === 202 ? 202 : r.status);
  } catch {
    return json({ ok: false, erro: "vm_indisponivel", mensagem: "Não consegui falar com o servidor das notícias." }, 502);
  }
}

export async function onRequest({ request }) {
  return json({ ok: false, erro: "metodo" }, 405, { Allow: "POST" });
}
