// POST /api/visita — sinal invisível de acesso ao site (contagem pedida pelo Gilson em 27/12/2026).
// Quem chama é o navegador do visitante, pelo bloco "Contagem invisível" no fim do atualizar.js.
// Público de propósito (visitante não tem login), mas com a origem conferida; a Function só repassa
// para a VM, com o segredo, o IP e o navegador do visitante — a VM grava o acesso e estima os
// visitantes únicos do dia. O IP NÃO fica guardado (na VM ele vira um hash curto e é descartado).
// Nada disto aparece na página: sem número, sem selo, sem texto novo.
import { json, origemOk } from "../_acesso.js";

export async function onRequestPost({ request, env }) {
  if (!origemOk(request)) return json({ ok: false, erro: "origem" }, 403);
  let dados = {};
  try {
    dados = await request.json();
  } catch {
    dados = {};
  }
  const corpo = {
    pagina: typeof dados.pagina === "string" ? dados.pagina.slice(0, 200) : "/",
    edicao: typeof dados.edicao === "string" ? dados.edicao.slice(0, 60) : "",
    ancora: typeof dados.ancora === "string" ? dados.ancora.slice(0, 120) : "",
  };
  try {
    const r = await fetch(env.PN_VM_URL + "/visita", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-PN-Segredo": env.PN_SEGREDO,
        "X-PN-IP": request.headers.get("CF-Connecting-IP") || "",
        "X-PN-UA": request.headers.get("User-Agent") || "",
      },
      body: JSON.stringify(corpo),
      signal: AbortSignal.timeout(5000),
    });
    const d = await r.json().catch(() => ({}));
    return json({ ok: r.ok, ...d }, r.ok ? 200 : 502);
  } catch {
    return json({ ok: false, erro: "vm_indisponivel" }, 502);
  }
}

export async function onRequest({ request }) {
  return json({ ok: false, erro: "metodo" }, 405, { Allow: "POST" });
}
