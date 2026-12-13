import { test } from 'node:test'
import assert from 'node:assert/strict'
import { validate } from './validate.ts'

const ok = { name: 'Иван', contact: 'ivan@mail.ru', message: 'нужен сайт для магазина' }

test('верные данные проходят', () => assert.deepEqual(validate(ok), {}))
test('контакт: почта, @ник и телефон в разной записи', () => {
  for (const contact of ['a@b.kz', '@ivan_test', '+7 (777) 123-45-67', '87771234567']) assert.deepEqual(validate({ ...ok, contact }), {}, contact)
})
test('контакт: мусор отклоняется', () => {
  for (const contact of ['', 'ivan', '@iv', '12345', 'a@b']) assert.ok(validate({ ...ok, contact }).contact, contact)
})
test('имя и описание: пустые и короткие отклоняются', () => {
  assert.ok(validate({ ...ok, name: ' ' }).name)
  assert.ok(validate({ ...ok, message: 'сайт' }).message)
})
