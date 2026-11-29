import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Stars } from '@react-three/drei'
import * as THREE from 'three'

function FloatingGeometry({ position, color, speed = 1 }: { position: [number, number, number]; color: string; speed?: number }) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    meshRef.current.rotation.x = clock.getElapsedTime() * speed * 0.3
    meshRef.current.rotation.y = clock.getElapsedTime() * speed * 0.5
  })

  return (
    <mesh ref={meshRef} position={position}>
      <octahedronGeometry args={[0.3, 0]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.3}
        transparent
        opacity={0.6}
        wireframe
      />
    </mesh>
  )
}

function ParticleField() {
  const ref = useRef<THREE.Points>(null)
  const count = 300

  const positions = React.useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 20
      arr[i * 3 + 1] = (Math.random() - 0.5) * 20
      arr[i * 3 + 2] = (Math.random() - 0.5) * 20
    }
    return arr
  }, [])

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.03
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#2563EB" transparent opacity={0.5} sizeAttenuation />
    </points>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#2563EB" />
      <pointLight position={[-5, -5, -5]} intensity={0.5} color="#8B5CF6" />

      <ParticleField />
      <Stars radius={30} depth={30} count={500} factor={2} saturation={0} fade speed={0.5} />

      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <FloatingGeometry position={[2, 1, -2]} color="#2563EB" speed={1} />
      </Float>
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
        <FloatingGeometry position={[-3, -1, -3]} color="#8B5CF6" speed={0.7} />
      </Float>
      <Float speed={2.5} rotationIntensity={0.7} floatIntensity={1.2}>
        <FloatingGeometry position={[0, 2, -4]} color="#22D3EE" speed={1.2} />
      </Float>
      <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.9}>
        <FloatingGeometry position={[-1.5, -2, -2]} color="#22C55E" speed={0.9} />
      </Float>
    </>
  )
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 75 }}
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      style={{ width: '100%', height: '100%' }}
      aria-hidden="true"
    >
      <Scene />
    </Canvas>
  )
}
