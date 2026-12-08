import AsteroidBeltPlanet from './AsteroidBeltPlanet'

/** Хиро: планета с поясом астероидов (на всю высоту экрана), палитра сайта. */
export function Home() {
  return <AsteroidBeltPlanet height="100svh" params={{ ink: '#f2f1ed', background: '#161616' }} />
}
