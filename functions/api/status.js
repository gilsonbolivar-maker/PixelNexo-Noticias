// GET /api/status — público, só leitura: hora da última atualização e se tem busca rodando.
import { json, vm } from "../_acesso.js";

export async function onRequestGet({ env }) {
  try {
    const r = await vm(env, "/status");
    if (!r.ok) throw new Error("vm " + r.status);
    const d = await r.json();
    const u = d.ultima_ok || null;
    return json(
      {
        ok: true,
        rodando: !!d.rodando,
        agora_utc: d.agora_utc,
        ultima: u && {
          fim_utc: u.fim_utc,
          hhmm_bahia: u.hhmm_bahia,
          dia_bahia: u.dia_bahia,
          automatica: !!u.automatica,
          modo: u.modo,
          resultado: u.resultado,
          novas: u.novas,
        },
      },
      200,
      { "Cache-Control": "public, max-age=0, s-maxage=10" }
    );
  } catch {
    return json({ ok: false }, 200);
  }
}
