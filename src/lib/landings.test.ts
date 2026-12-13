import { test } from 'node:test'
import assert from 'node:assert/strict'
import { landings } from '../content/landings.ts'
import { services } from '../content/services.ts'

test('посадочные: адреса уникальны, услуга существует, тексты на месте', () => {
  assert.equal(new Set(landings.map((l) => l.slug)).size, landings.length)
  for (const l of landings) {
    assert.match(l.slug, /^[a-z0-9-]+$/, l.slug)
    assert.ok(services.some((s) => s.id === l.service), l.slug)
    assert.ok(l.title.length <= 100 && l.description.length <= 200, `${l.slug}: длина title/description`)
    assert.ok(l.include.length && l.steps.length && l.faq.length && l.forWhom.length, l.slug)
  }
})
