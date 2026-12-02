// GET /api/atualizar/entrar — só serve para passar pelo login do Access (e-mail + código);
// depois volta para a página com ?atualizar=1, que então dispara a busca.
import { emailDoAccess } from "../../_acesso.js";

export async function onRequestGet({ request, env }) {
  const email = await emailDoAccess(request, env);
  if (!email) return new Response("Acesso negado", { status: 403 });
  return new Response(null, { status: 302, headers: { Location: "/?atualizar=1", "Cache-Control": "no-store" } });
}
