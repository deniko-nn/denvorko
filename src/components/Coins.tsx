import { useEffect, useRef } from 'react'

/** Стеклянные монеты в вихре (three.js). Часть монет уходит за край экрана: холст растянут на всю панель.
    shortcut: без частиц и бликов-«frost» из Pro-версии, только физический материал three; при нужде — добавить постобработку. */
export function Coins() {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = host.current
    if (!el) return
    let stop = () => {}
    let dead = false
    ;(async () => {
      const THREE = await import('three')
      const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js')
      if (dead) return
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
      let renderer: InstanceType<typeof THREE.WebGLRenderer>
      try { renderer = new THREE.WebGLRenderer({ antialias: true }) } catch { return } // без WebGL остаётся тёмный фон
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
      renderer.setClearColor(0x0a0a0a)
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      el.appendChild(renderer.domElement)
      renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block'

      const scene = new THREE.Scene()
      const pmrem = new THREE.PMREMGenerator(renderer)
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
      scene.environmentIntensity = 0.9
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
      camera.position.z = 9

      const key = new THREE.PointLight(0xff3050, 60, 30); key.position.set(-3, 3, 5); scene.add(key)
      const rim = new THREE.PointLight(0xffffff, 30, 30); rim.position.set(4, -3, 4); scene.add(rim)

      // монета: круг с фаской (extrude + bevel), ось вдоль z
      const R = 0.62, T = 0.22, B = 0.16
      const shape = new THREE.Shape(); shape.absarc(0, 0, R, 0, Math.PI * 2, false)
      const geo = new THREE.ExtrudeGeometry(shape, { depth: T, bevelEnabled: true, bevelThickness: B * 0.5, bevelSize: B * 0.5, bevelSegments: 6, curveSegments: 64 })
      geo.translate(0, 0, -T / 2)
      const mat = new THREE.MeshPhysicalMaterial({
        color: 0xff4d6a, emissive: 0x710014, emissiveIntensity: 0.5, transmission: 0.9, thickness: 1.2, ior: 1.45, dispersion: 0.5, roughness: 0.2,
        attenuationColor: new THREE.Color(0x710014), attenuationDistance: 1.4, clearcoat: 1, clearcoatRoughness: 0.1, envMapIntensity: 1.2,
      })

      // светящийся фон за монетами: стеклу есть что преломлять
      const c = document.createElement('canvas'); c.width = c.height = 256
      const g = c.getContext('2d')!.createRadialGradient(128, 128, 0, 128, 128, 128)
      g.addColorStop(0, 'rgba(113,0,20,.9)'); g.addColorStop(0.5, 'rgba(80,0,14,.45)'); g.addColorStop(1, 'rgba(10,10,10,0)')
      c.getContext('2d')!.fillStyle = g; c.getContext('2d')!.fillRect(0, 0, 256, 256)
      const glow = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }))
      glow.position.z = -2.5; scene.add(glow)

      const group = new THREE.Group(); scene.add(group)
      const N = 18
      const coins = Array.from({ length: N }, (_, i) => {
        const m = new THREE.Mesh(geo, mat)
        const a = i * 2.4, r = 0.72 * Math.sqrt(i + 1.2) * 1.2 // спираль Фермата = вихрь
        m.userData = { a, r, z: -i * 0.12, ph: i * 1.7 }
        group.add(m)
        return m
      })

      const mouse = { x: 0, y: 0, sx: 0, sy: 0 }
      const onMove = (e: PointerEvent) => {
        const b = el.getBoundingClientRect()
        mouse.x = ((e.clientX - b.left) / b.width - 0.5) * 2
        mouse.y = ((e.clientY - b.top) / b.height - 0.5) * 2
      }
      addEventListener('pointermove', onMove)

      const resize = () => {
        const w = el.clientWidth, h = el.clientHeight
        renderer.setSize(w, h, false)
        camera.aspect = w / h; camera.updateProjectionMatrix()
        // центр вихря у правого края панели: правая часть спирали уходит за экран
        const vw = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z * camera.aspect
        group.position.x = vw * (w < h ? 0.18 : 0.3); glow.position.x = group.position.x
      }
      new ResizeObserver(resize).observe(el); resize()

      let raf = 0
      const draw = (t: number) => {
        const s = reduce ? 0 : t / 1000
        mouse.sx += (mouse.x - mouse.sx) * 0.06; mouse.sy += (mouse.y - mouse.sy) * 0.06
        group.rotation.z = s * 0.12
        coins.forEach((m) => {
          const { a, r, z, ph } = m.userData
          m.position.set(Math.cos(a) * r, Math.sin(a) * r, z + Math.sin(s + ph) * 0.15)
          m.rotation.set(0.9 + Math.sin(s * 0.8 + ph) * 0.5 - mouse.sy * 0.25, 0.4 + Math.cos(s * 0.7 + ph) * 0.5 + mouse.sx * 0.3, -group.rotation.z + a)
        })
        camera.position.x = mouse.sx * 0.6; camera.position.y = -mouse.sy * 0.4; camera.lookAt(0, 0, 0)
        renderer.render(scene, camera)
        raf = requestAnimationFrame(draw)
      }
      raf = requestAnimationFrame(draw)

      stop = () => {
        cancelAnimationFrame(raf); removeEventListener('pointermove', onMove)
        geo.dispose(); mat.dispose(); pmrem.dispose(); renderer.dispose(); renderer.domElement.remove()
      }
    })()
    return () => { dead = true; stop() }
  }, [])

  return <div ref={host} className="coins" aria-hidden="true" />
}
