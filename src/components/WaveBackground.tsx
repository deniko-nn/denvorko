// Лёгкий фон: две волны едут по горизонтали. Статичный SVG, анимация только transform (видеокарта, без скриптов).
const W = 2400 // ширина = два периода сдвига: при сдвиге на половину кадр совпадает с исходным
const wave = (base: number, amp: number, phase: number) => {
  let d = ''
  for (let x = 0; x <= W; x += 20) d += `${x ? 'L' : 'M'}${x} ${(base + amp * Math.sin((x / W) * Math.PI * 8 + phase)).toFixed(1)}`
  return d
}

export function WaveBackground() {
  return (
    <svg className="wave" viewBox={`0 0 ${W} 400`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d={wave(250, 26, 0)} fill="none" stroke="#ff6b1a" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <path d={wave(300, 38, 2)} fill="none" stroke="#efe9fb" strokeWidth="1" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}
