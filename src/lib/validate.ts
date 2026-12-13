export type Errors = Partial<Record<'name' | 'contact' | 'message', string>>

/** Проверка полей заявки: имя, контакт (почта, @ник или телефон от 7 цифр) и описание задачи. */
export function validate(v: { name: string; contact: string; message: string }): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'укажите имя'
  const c = v.contact.trim()
  if (!(/^\S+@\S+\.\S+$/.test(c) || /^@\w{4,}$/.test(c) || c.replace(/\D/g, '').length >= 7)) e.contact = 'укажите почту, телефон или @ник в Telegram'
  if (v.message.trim().length < 10) e.message = 'опишите задачу хотя бы в одном предложении'
  return e
}
