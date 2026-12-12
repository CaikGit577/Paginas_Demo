import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

function applyPalette(materials, theme) {
  if (!materials) return
  const isDark = theme === 'dark'
  materials.core.emissive.set(isDark ? 0x342766 : 0x27675b)
  materials.core.color.set(isDark ? 0x162131 : 0x16352f)
  materials.wire.color.set(isDark ? 0x7fffe2 : 0x008a78)
  materials.orbit.color.set(isDark ? 0x72f3dc : 0x009b83)
  materials.spark.emissive.set(isDark ? 0x7fffdf : 0x00a88f)
}

function buildShield() {
  const shape = new THREE.Shape()
  shape.moveTo(-0.62, 0.72)
  shape.lineTo(0.62, 0.72)
  shape.lineTo(0.52, -0.14)
  shape.lineTo(0, -0.78)
  shape.lineTo(-0.52, -0.14)
  shape.closePath()
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.16,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.035,
    bevelThickness: 0.025,
  })
  geometry.center()
  return geometry
}

export default function ArenaScene({ theme }) {
  const canvasRef = useRef(null)
  const stageRef = useRef(null)
  const materialsRef = useRef(null)
  const [unsupported, setUnsupported] = useState(false)

  useEffect(() => {
    applyPalette(materialsRef.current, theme)
  }, [theme])

  useEffect(() => {
    const canvas = canvasRef.current
    const host = stageRef.current
    if (!canvas || !host) return undefined

    let renderer
    let observer
    let resizeObserver
    let timer
    let visible = true
    let reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let pointerX = 0
    let pointerY = 0
    let targetX = 0
    let targetY = 0
    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-4, 4, 4, -4, 0.1, 80)
    camera.position.set(0, 0, 24)
    camera.lookAt(0, 0, 0)

    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
        stencil: false,
        depth: true,
      })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1.35 : 1.75))
      renderer.setClearColor(0x000000, 0)
      renderer.outputColorSpace = THREE.SRGBColorSpace
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 1.15
    } catch {
      setUnsupported(true)
      return undefined
    }

    const stage = new THREE.Group()
    const assembly = new THREE.Group()
    const orbitAssembly = new THREE.Group()
    stage.add(assembly, orbitAssembly)
    scene.add(stage)

    scene.add(new THREE.HemisphereLight(0xdffaff, 0x1b1035, 1.35))
    const keyLight = new THREE.DirectionalLight(0xc6fff4, 2.8)
    keyLight.position.set(-4, 6, 8)
    scene.add(keyLight)
    const tealLight = new THREE.PointLight(0x4fffe0, 110, 18, 2)
    tealLight.position.set(-3, 2, 4)
    scene.add(tealLight)
    const violetLight = new THREE.PointLight(0x9272ff, 145, 20, 2)
    violetLight.position.set(3, -2, 3)
    scene.add(violetLight)

    const coreMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x162131,
      metalness: 0.56,
      roughness: 0.23,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      emissive: 0x342766,
      emissiveIntensity: 0.8,
      flatShading: true,
    })
    const coreGeometry = new THREE.IcosahedronGeometry(1.08, 1)
    const core = new THREE.Mesh(coreGeometry, coreMaterial)
    core.position.z = 0.08
    assembly.add(core)

    const wireMaterial = new THREE.MeshBasicMaterial({
      color: 0x7fffe2,
      wireframe: true,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    })
    const wireCore = new THREE.Mesh(coreGeometry, wireMaterial)
    wireCore.scale.setScalar(1.09)
    wireCore.position.z = 0.1
    assembly.add(wireCore)

    const haloMaterial = new THREE.MeshBasicMaterial({
      color: 0x734dff,
      transparent: true,
      opacity: 0.075,
      side: THREE.BackSide,
      depthWrite: false,
    })
    const halo = new THREE.Mesh(new THREE.SphereGeometry(2.56, 32, 24), haloMaterial)
    halo.scale.set(1, 1, 0.44)
    halo.position.z = -0.85
    assembly.add(halo)

    const ringMaterial = new THREE.MeshStandardMaterial({
      color: 0x72f3dc,
      metalness: 0.52,
      roughness: 0.24,
      emissive: 0x087e71,
      emissiveIntensity: 1.25,
    })
    const mainRing = new THREE.Mesh(new THREE.TorusGeometry(2.03, 0.068, 14, 144), ringMaterial)
    mainRing.rotation.set(0.58, -0.18, 0.2)
    mainRing.position.z = -0.22
    assembly.add(mainRing)

    const orbitMaterial = new THREE.MeshBasicMaterial({
      color: 0x72f3dc,
      transparent: true,
      opacity: 0.76,
    })
    const orbitOne = new THREE.Mesh(new THREE.TorusGeometry(2.45, 0.018, 8, 160), orbitMaterial)
    orbitOne.rotation.set(0.9, 0.38, -0.38)
    orbitOne.position.z = -0.9
    orbitAssembly.add(orbitOne)
    const orbitTwo = new THREE.Mesh(new THREE.TorusGeometry(1.76, 0.026, 8, 128), new THREE.MeshBasicMaterial({ color: 0xff936f, transparent: true, opacity: 0.62 }))
    orbitTwo.rotation.set(-0.72, 0.55, 0.35)
    orbitTwo.position.z = -0.45
    orbitAssembly.add(orbitTwo)
    const orbitThree = new THREE.Mesh(new THREE.TorusGeometry(2.72, 0.012, 8, 160), new THREE.MeshBasicMaterial({ color: 0x8c78ff, transparent: true, opacity: 0.55 }))
    orbitThree.rotation.set(0.36, -0.82, 0.1)
    orbitThree.position.z = -1.18
    orbitAssembly.add(orbitThree)

    const shieldMaterial = new THREE.MeshStandardMaterial({
      color: 0x0a1019,
      metalness: 0.76,
      roughness: 0.22,
      emissive: 0x10242c,
      emissiveIntensity: 0.8,
    })
    const shield = new THREE.Mesh(buildShield(), shieldMaterial)
    shield.position.set(0, 0, 0.82)
    assembly.add(shield)

    const emblemCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.38, 0.22, 1.28),
      new THREE.Vector3(0, -0.25, 1.3),
      new THREE.Vector3(0.38, 0.22, 1.28),
    ])
    const emblemMaterial = new THREE.MeshBasicMaterial({ color: 0xb7ff74 })
    const emblem = new THREE.Mesh(new THREE.TubeGeometry(emblemCurve, 22, 0.035, 8, false), emblemMaterial)
    assembly.add(emblem)
    const emblemStem = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.32, 0.07), emblemMaterial)
    emblemStem.position.set(0, 0.3, 1.29)
    assembly.add(emblemStem)

    const sparkMaterial = new THREE.MeshStandardMaterial({
      color: 0xd8fff4,
      metalness: 0.24,
      roughness: 0.3,
      emissive: 0x7fffdf,
      emissiveIntensity: 1.6,
    })
    const sparkGeometry = new THREE.OctahedronGeometry(0.105, 0)
    const sparkCount = 18
    const sparks = new THREE.InstancedMesh(sparkGeometry, sparkMaterial, sparkCount)
    const dummy = new THREE.Object3D()
    for (let i = 0; i < sparkCount; i += 1) {
      const angle = (i / sparkCount) * Math.PI * 2
      const radius = i % 3 === 0 ? 3.05 : 2.68 + (i % 4) * 0.16
      dummy.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius * 0.72, Math.sin(i * 7.3) * 0.52)
      dummy.rotation.set(i * 0.24, angle, i * 0.41)
      dummy.scale.setScalar(i % 5 === 0 ? 1.5 : 0.66 + (i % 3) * 0.2)
      dummy.updateMatrix()
      sparks.setMatrixAt(i, dummy.matrix)
    }
    sparks.instanceMatrix.needsUpdate = true
    orbitAssembly.add(sparks)

    const particleCount = 540
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i += 1) {
      const t = i * 2.399963229728653
      const radius = 2.8 + ((i * 37) % 97) / 97 * 2.7
      positions[i * 3] = Math.cos(t) * radius
      positions[i * 3 + 1] = Math.sin(t) * radius * 0.76
      positions[i * 3 + 2] = Math.sin(i * 19.13) * 2.2 - 1.1
    }
    const particleGeometry = new THREE.BufferGeometry()
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const particleMaterial = new THREE.PointsMaterial({
      color: 0xd8fff4,
      size: 0.035,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
    })
    const particles = new THREE.Points(particleGeometry, particleMaterial)
    orbitAssembly.add(particles)

    const fineRing = new THREE.Mesh(
      new THREE.TorusGeometry(3.08, 0.008, 6, 180),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.18 }),
    )
    fineRing.rotation.set(0.22, 0.86, -0.4)
    fineRing.position.z = -1.4
    orbitAssembly.add(fineRing)

    materialsRef.current = { core: coreMaterial, wire: wireMaterial, orbit: orbitMaterial, spark: sparkMaterial }
    applyPalette(materialsRef.current, theme)
    setUnsupported(false)

    function resize() {
      if (!renderer || !host) return
      const width = Math.max(1, host.clientWidth)
      const height = Math.max(1, host.clientHeight)
      const compact = width < 700
      const frustumHeight = compact ? 8.2 : 8.5
      const unit = height / frustumHeight
      const aspect = width / height
      camera.left = (-frustumHeight * aspect) / 2
      camera.right = (frustumHeight * aspect) / 2
      camera.top = frustumHeight / 2
      camera.bottom = -frustumHeight / 2
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
      const focusX = width * (compact ? 0.69 : 0.72)
      const focusY = height * (compact ? 0.71 : 0.52)
      stage.position.set((focusX - width / 2) / unit, (height / 2 - focusY) / unit, 0)
      stage.scale.setScalar(compact ? 0.74 : 1)
      renderer.render(scene, camera)
    }

    function onPointerMove(event) {
      if (window.innerWidth < 700) return
      targetX = ((event.clientX / window.innerWidth) - 0.5) * 2
      targetY = ((event.clientY / window.innerHeight) - 0.5) * 2
    }

    function render() {
      if (!renderer) return
      timer.update()
      const delta = Math.min(timer.getDelta(), 0.04)
      const elapsed = timer.getElapsed()
      pointerX += (targetX - pointerX) * Math.min(delta * 1.7, 1)
      pointerY += (targetY - pointerY) * Math.min(delta * 1.7, 1)
      stage.rotation.y = Math.sin(elapsed * 0.2) * 0.08 + pointerX * 0.055
      stage.rotation.x = pointerY * 0.035
      assembly.rotation.y = Math.sin(elapsed * 0.31) * 0.13
      assembly.rotation.z = Math.sin(elapsed * 0.22) * 0.035
      orbitAssembly.rotation.z = elapsed * 0.045
      sparks.rotation.y = -elapsed * 0.055
      particles.rotation.z = -elapsed * 0.018
      renderer.render(scene, camera)
    }

    function refreshLoop() {
      if (!renderer) return
      if (visible && !reducedMotion.matches) renderer.setAnimationLoop(render)
      else {
        renderer.setAnimationLoop(null)
        render()
      }
    }

    timer = new THREE.Timer()
    timer.connect(document)
    resize()
    resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(host)
    observer = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true
      refreshLoop()
    }, { threshold: 0.02 })
    observer.observe(host)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    reducedMotion.addEventListener('change', refreshLoop)
    refreshLoop()

    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      reducedMotion.removeEventListener('change', refreshLoop)
      observer?.disconnect()
      resizeObserver?.disconnect()
      renderer?.setAnimationLoop(null)
      timer?.dispose()
      const geometries = new Set()
      const materials = new Set()
      scene.traverse((object) => {
        if (object.geometry) geometries.add(object.geometry)
        if (object.material) {
          for (const material of Array.isArray(object.material) ? object.material : [object.material]) materials.add(material)
        }
      })
      geometries.forEach((geometry) => geometry.dispose())
      materials.forEach((material) => material.dispose())
      scene.clear()
      renderer?.dispose()
      materialsRef.current = null
    }
  }, [])

  return (
    <div ref={stageRef} className="arena-visual" aria-hidden="true">
      <div className="arena-fallback" />
      <canvas ref={canvasRef} className="arena-canvas" style={unsupported ? { display: 'none' } : undefined} />
    </div>
  )
}
