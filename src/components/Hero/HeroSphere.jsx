import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

function Sphere() {
  const meshRef = useRef()
  const wireRef = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.15
      meshRef.current.rotation.y = t * 0.2
    }
    if (wireRef.current) {
      wireRef.current.rotation.x = -t * 0.1
      wireRef.current.rotation.y = -t * 0.15
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.8}>
      <group>
        {/* Inner glowing sphere */}
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[1.8, 4]} />
          <MeshDistortMaterial
            color="#00f0ff"
            emissive="#00f0ff"
            emissiveIntensity={0.15}
            transparent
            opacity={0.1}
            distort={0.3}
            speed={2}
            roughness={0.2}
          />
        </mesh>

        {/* Outer wireframe */}
        <mesh ref={wireRef}>
          <icosahedronGeometry args={[2.2, 3]} />
          <meshBasicMaterial
            color="#a855f7"
            wireframe
            transparent
            opacity={0.2}
          />
        </mesh>

        {/* Core glow */}
        <mesh>
          <sphereGeometry args={[0.4, 16, 16]} />
          <meshBasicMaterial
            color="#00f0ff"
            transparent
            opacity={0.6}
          />
        </mesh>

        {/* Point light from center */}
        <pointLight color="#00f0ff" intensity={2} distance={8} />
      </group>
    </Float>
  )
}

function OrbitalRing({ radius = 2.5, speed = 0.3, color = '#00f0ff' }) {
  const ringRef = useRef()

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.elapsedTime * speed
    }
  })

  const points = []
  for (let i = 0; i <= 128; i++) {
    const angle = (i / 128) * Math.PI * 2
    points.push(new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, 0))
  }
  const curve = new THREE.CatmullRomCurve3(points, true)

  return (
    <group ref={ringRef}>
      <mesh>
        <tubeGeometry args={[curve, 128, 0.005, 8, true]} />
        <meshBasicMaterial color={color} transparent opacity={0.3} />
      </mesh>
    </group>
  )
}

export default function HeroSphere() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Sphere />
        <OrbitalRing radius={2.8} speed={0.2} color="#00f0ff" />
        <OrbitalRing radius={3.2} speed={-0.15} color="#a855f7" />
        <ambientLight intensity={0.3} />
      </Canvas>
    </div>
  )
}
