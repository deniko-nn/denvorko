// Cloudflare Worker: принимает заявку с сайта и пересылает её в Telegram.
// Токен бота и chat_id лежат в секретах Worker (BOT_TOKEN, CHAT_ID), в коде сайта и в репозитории их нет.
// ALLOWED_ORIGIN: адрес сайта без пути, например https://deniko-nn.github.io
const clip = (v, n) => String(v ?? '').trim().slice(0, n)

export default {
  async fetch(req, env) {
    const cors = { 'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN, 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', Vary: 'Origin' }
    const reply = (status, body = '') => new Response(body, { status, headers: cors })
    if (req.method === 'OPTIONS') return reply(204)
    if (req.method !== 'POST' || req.headers.get('Origin') !== env.ALLOWED_ORIGIN) return reply(403)

    let d
    try { d = await req.json() } catch { return reply(400) }
    const [name, contact, service, message] = [clip(d.name, 100), clip(d.contact, 100), clip(d.service, 100), clip(d.message, 2000)]
    if (!name || !contact || !message) return reply(400)

    // без parse_mode: текст уходит как есть, разметка из заявки не сработает
    const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: env.CHAT_ID, text: `новая заявка\nимя: ${name}\nконтакт: ${contact}\nнаправление: ${service}\n\n${message}` }),
    })
    return reply(r.ok ? 200 : 502)
  },
}
