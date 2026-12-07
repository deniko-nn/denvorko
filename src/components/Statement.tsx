/** Крупное утверждение под первым экраном. Старый эффект проявления слов убран: блок будет оформлен отдельно. */
export function Statement({ children }: { children: string }) {
  return (
    <section className="section statement" aria-label="Главная мысль">
      <div className="container"><p>{children}</p></div>
    </section>
  )
}
