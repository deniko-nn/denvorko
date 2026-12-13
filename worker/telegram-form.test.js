import { test } from 'node:test'
import assert from 'node:assert/strict'
import worker from './telegram-form.js'

const env = { ALLOWED_ORIGIN: 'https://site.test', BOT_TOKEN: 'T', CHAT_ID: '42' }
const good = { name: 'Иван', contact: '@ivan_test', service: 'seo', message: 'нужен сайт для магазина' }
const post = (body, origin = env.ALLOWED_ORIGIN) => new Request('https://w.test/', { method: 'POST', headers: { Origin: origin }, body: JSON.stringify(body) })

test('заявка уходит в Telegram с нужным chat_id и текстом', async () => {
  let sent
  globalThis.fetch = async (url, init) => { sent = { url, body: JSON.parse(init.body) }; return new Response('{}', { status: 200 }) }
  assert.equal((await worker.fetch(post(good), env)).status, 200)
  assert.match(sent.url, /\/botT\/sendMessage$/)
  assert.equal(sent.body.chat_id, '42')
  assert.match(sent.body.text, /Иван[\s\S]*@ivan_test[\s\S]*нужен сайт/)
})
test('чужой сайт, пустые поля и не-JSON отклоняются, в Telegram ничего не уходит', async () => {
  globalThis.fetch = async () => assert.fail('в Telegram не должно ничего уходить')
  assert.equal((await worker.fetch(post(good, 'https://evil.test'), env)).status, 403)
  assert.equal((await worker.fetch(post({ ...good, message: ' ' }), env)).status, 400)
  assert.equal((await worker.fetch(new Request('https://w.test/', { method: 'POST', headers: { Origin: env.ALLOWED_ORIGIN }, body: 'x' }), env)).status, 400)
})
test('ошибка Telegram возвращается как 502', async () => {
  globalThis.fetch = async () => new Response('{}', { status: 400 })
  assert.equal((await worker.fetch(post(good), env)).status, 502)
})
