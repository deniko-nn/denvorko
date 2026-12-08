// Лёгкий фон: орбиты вокруг планеты. Статичный SVG, без скриптов и видеокарты.
const CX = 1184 // центр орбит: правее середины, там, где стоит планета
const CY = 500
const TILT = -22
const RINGS = [
  { r: 150, dash: false, dots: [[40, 3]] },
  { r: 260, dash: true, dots: [[200, 2.5], [320, 2]] },
  { r: 390, dash: false, dots: [[70, 3.5], [250, 2]] },
  { r: 540, dash: true, dots: [[130, 2.5], [300, 2]] },
  { r: 720, dash: false, dots: [[10, 2], [190, 3]] },
  { r: 940, dash: true, dots: [[100, 2.5]] },
  { r: 1200, dash: false, dots: [[230, 2]] },
] as const
const SQUASH = 0.38 // сплюснутость эллипса: вид на орбиты под углом

export function OrbitBackground() {
  return (
    <svg className="orbit" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <g transform={`rotate(${TILT} ${CX} ${CY})`} fill="none" stroke="#161616" strokeWidth="1" vectorEffect="non-scaling-stroke">
        {RINGS.map((ring, i) => (
          <g key={ring.r}>
            <ellipse cx={CX} cy={CY} rx={ring.r} ry={ring.r * SQUASH} strokeDasharray={ring.dash ? '2 9' : undefined} vectorEffect="non-scaling-stroke" />
            {ring.dots.map(([deg, size]) => {
              const a = (deg * Math.PI) / 180
              return <circle key={deg} cx={CX + ring.r * Math.cos(a)} cy={CY + ring.r * SQUASH * Math.sin(a)} r={size} fill={i === 2 && deg === 70 ? '#710014' : '#161616'} stroke="none" />
            })}
          </g>
        ))}
      </g>
    </svg>
  )
}
