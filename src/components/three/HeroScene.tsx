import React, { useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Stars, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

function CyberCore() {
  const groupRef = useRef<THREE.Group>(null)
  const outerRef = useRef<THREE.Mesh>(null)
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)
  const ring3Ref = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const spinBoost = useRef(0)
  const { viewport } = useThree()

  // Position on the right on wide screens, centered & slightly higher on mobile
  const isWide = viewport.width > 7.5
  const targetX = isWide ? 2.55 : 0
  const targetY = isWide ? 0.1 : 0.4
  const scale = isWide ? 1.05 : 0.72

  useFrame(({ clock, pointer }, delta) => {
    const t = clock.getElapsedTime()
    spinBoost.current = THREE.MathUtils.lerp(spinBoost.current, 0, Math.min(1, delta * 3))

    if (groupRef.current) {
      // Smooth mouse-reactive tilt
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.55 + t * 0.18 + spinBoost.current,
        0.06
      )
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.35,
        0.06
      )
    }

    if (outerRef.current) {
      outerRef.current.rotation.y = -t * 0.25 - spinBoost.current * 0.5
      outerRef.current.rotation.z = t * 0.15
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z = t * 0.45
    if (ring2Ref.current) ring2Ref.current.rotation.z = -t * 0.35
    if (ring3Ref.current) ring3Ref.current.rotation.x = t * 0.3
  })

  return (
    <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.6}>
      <group
        ref={groupRef}
        position={[targetX, targetY, 0]}
        scale={hovered ? scale * 1.06 : scale}
        onPointerOver={() => {
          setHovered(true)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          setHovered(false)
          document.body.style.cursor = 'auto'
        }}
        onClick={() => {
          spinBoost.current += Math.PI * 1.5
        }}
      >
        {/* Distorted glowing energy core */}
        <mesh>
          <icosahedronGeometry args={[0.92, 4]} />
          <MeshDistortMaterial
            color={hovered ? '#22D3EE' : '#2563EB'}
            emissive="#1D4ED8"
            emissiveIntensity={hovered ? 0.9 : 0.55}
            roughness={0.18}
            metalness={0.85}
            distort={0.28}
            speed={2.2}
          />
        </mesh>

        {/* Outer wireframe geodesic cage */}
        <mesh ref={outerRef}>
          <icosahedronGeometry args={[1.32, 1]} />
          <meshStandardMaterial
            color="#22D3EE"
            emissive="#22D3EE"
            emissiveIntensity={0.5}
            wireframe
            transparent
            opacity={hovered ? 0.75 : 0.42}
          />
        </mesh>

        {/* Orbital Ring 1 */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.3, 0]}>
          <torusGeometry args={[1.68, 0.018, 16, 100]} />
          <meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={0.8} transparent opacity={0.7} />
          <mesh position={[1.68, 0, 0]}>
            <sphereGeometry args={[0.075, 16, 16]} />
            <meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={1.5} />
          </mesh>
        </mesh>

        {/* Orbital Ring 2 */}
        <mesh ref={ring2Ref} rotation={[-Math.PI / 3, -0.4, 0]}>
          <torusGeometry args={[1.95, 0.015, 16, 100]} />
          <meshStandardMaterial color="#8B5CF6" emissive="#8B5CF6" emissiveIntensity={0.8} transparent opacity={0.6} />
          <mesh position={[-1.95, 0, 0]}>
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshStandardMaterial color="#8B5CF6" emissive="#8B5CF6" emissiveIntensity={1.5} />
          </mesh>
        </mesh>

        {/* Orbital Ring 3 */}
        <mesh ref={ring3Ref} rotation={[0.2, Math.PI / 2.5, 0]}>
          <torusGeometry args={[2.22, 0.012, 16, 100]} />
          <meshStandardMaterial color="#2563EB" emissive="#2563EB" emissiveIntensity={0.7} transparent opacity={0.45} />
          <mesh position={[0, 2.22, 0]}>
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshStandardMaterial color="#22C55E" emissive="#22C55E" emissiveIntensity={1.5} />
          </mesh>
        </mesh>
      </group>
    </Float>
  )
}

function FloatingGeometry({ position, color, speed = 1 }: { position: [number, number, number]; color: string; speed?: number }) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    meshRef.current.rotation.x = clock.getElapsedTime() * speed * 0.3
    meshRef.current.rotation.y = clock.getElapsedTime() * speed * 0.5
  })

  return (
    <mesh ref={meshRef} position={position}>
      <octahedronGeometry args={[0.26, 0]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.4}
        transparent
        opacity={0.55}
        wireframe
      />
    </mesh>
  )
}

function ParticleField() {
  const ref = useRef<THREE.Points>(null)
  const count = 420

  const positions = React.useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 22
      arr[i * 3 + 1] = (Math.random() - 0.5) * 22
      arr[i * 3 + 2] = (Math.random() - 0.5) * 22
    }
    return arr
  }, [])

  useFrame(({ clock, pointer }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.025 + pointer.x * 0.08
      ref.current.rotation.x = pointer.y * 0.05
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.045} color="#22D3EE" transparent opacity={0.5} sizeAttenuation />
    </points>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight position={[6, 6, 6]} intensity={2} color="#22D3EE" />
      <pointLight position={[-6, -4, 4]} intensity={1.2} color="#8B5CF6" />
      <pointLight position={[0, -6, -4]} intensity={0.8} color="#2563EB" />

      <ParticleField />
      <Stars radius={32} depth={32} count={700} factor={2.5} saturation={0} fade speed={0.6} />

      <CyberCore />

      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <FloatingGeometry position={[-3.8, 1.8, -2]} color="#2563EB" speed={1} />
      </Float>
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
        <FloatingGeometry position={[-3.2, -1.6, -3]} color="#8B5CF6" speed={0.7} />
      </Float>
      <Float speed={2.2} rotationIntensity={0.6} floatIntensity={1.1}>
        <FloatingGeometry position={[0.4, 2.4, -3.5]} color="#22D3EE" speed={1.1} />
      </Float>
    </>
  )
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.5], fov: 65 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ width: '100%', height: '100%' }}
      aria-hidden="true"
    >
      <Scene />
    </Canvas>
  )
}
