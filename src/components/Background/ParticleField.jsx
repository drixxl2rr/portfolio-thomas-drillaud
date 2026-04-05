import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Particles({ count = 2000 }) {
  const mesh = useRef()
  const mousePos = useRef({ x: 0, y: 0 })

  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const velocities = new Float32Array(count * 3)
    const sizes = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20

      velocities[i * 3] = (Math.random() - 0.5) * 0.002
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.002
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.002

      sizes[i] = Math.random() * 3 + 0.5
    }

    return { positions, velocities, sizes }
  }, [count])

  useFrame((state) => {
    if (!mesh.current) return

    const positions = mesh.current.geometry.attributes.position.array
    const time = state.clock.elapsedTime

    // Update mouse position from pointer
    mousePos.current.x = state.pointer.x * 5
    mousePos.current.y = state.pointer.y * 5

    for (let i = 0; i < count; i++) {
      const i3 = i * 3

      // Organic floating motion
      positions[i3] += Math.sin(time * 0.3 + i * 0.01) * 0.001 + particles.velocities[i3]
      positions[i3 + 1] += Math.cos(time * 0.2 + i * 0.015) * 0.001 + particles.velocities[i3 + 1]
      positions[i3 + 2] += Math.sin(time * 0.1 + i * 0.02) * 0.001 + particles.velocities[i3 + 2]

      // Mouse repulsion
      const dx = positions[i3] - mousePos.current.x
      const dy = positions[i3 + 1] - mousePos.current.y
      const dist = Math.sqrt(dx * dx + dy * dy)

      if (dist < 3) {
        const force = (3 - dist) * 0.005
        positions[i3] += dx * force
        positions[i3 + 1] += dy * force
      }

      // Wrap around bounds
      if (Math.abs(positions[i3]) > 10) positions[i3] *= -0.95
      if (Math.abs(positions[i3 + 1]) > 10) positions[i3 + 1] *= -0.95
      if (Math.abs(positions[i3 + 2]) > 10) positions[i3 + 2] *= -0.95
    }

    mesh.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particles.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={count}
          array={particles.sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#00f0ff"
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

function FloatingLines() {
  const linesRef = useRef()

  const lineData = useMemo(() => {
    const positions = []
    for (let i = 0; i < 30; i++) {
      const x = (Math.random() - 0.5) * 16
      const y = (Math.random() - 0.5) * 16
      const z = (Math.random() - 0.5) * 10
      const len = Math.random() * 2 + 0.5
      const angle = Math.random() * Math.PI * 2

      positions.push(x, y, z)
      positions.push(x + Math.cos(angle) * len, y + Math.sin(angle) * len, z)
    }
    return new Float32Array(positions)
  }, [])

  useFrame((state) => {
    if (linesRef.current) {
      linesRef.current.rotation.y = state.clock.elapsedTime * 0.02
      linesRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.1
    }
  })

  return (
    <lineSegments ref={linesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={lineData.length / 3}
          array={lineData}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial color="#a855f7" transparent opacity={0.15} />
    </lineSegments>
  )
}

export default function ParticleField() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true }}
      >
        <Particles />
        <FloatingLines />
        <ambientLight intensity={0.1} />
      </Canvas>
    </div>
  )
}
