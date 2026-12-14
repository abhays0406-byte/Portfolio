import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Stars({ count = 6000 }) {
  const mesh = useRef()

  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors    = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 200
      positions[i * 3 + 1] = (Math.random() - 0.5) * 200
      positions[i * 3 + 2] = (Math.random() - 0.5) * 200

      const colorChoice = Math.random()
      if (colorChoice < 0.6) {
        colors[i * 3]     = 0.9 + Math.random() * 0.1
        colors[i * 3 + 1] = 0.9 + Math.random() * 0.1
        colors[i * 3 + 2] = 0.9 + Math.random() * 0.1
      } else if (colorChoice < 0.8) {
        colors[i * 3] = 0.48; colors[i * 3 + 1] = 0.23; colors[i * 3 + 2] = 0.93
      } else {
        colors[i * 3] = 0.02; colors[i * 3 + 1] = 0.71; colors[i * 3 + 2] = 0.83
      }
    }
    return [positions, colors]
  }, [count])

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.x = state.clock.elapsedTime * 0.02
      mesh.current.rotation.y = state.clock.elapsedTime * 0.01
    }
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color"    args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.25} vertexColors transparent opacity={0.9} sizeAttenuation />
    </points>
  )
}

function FloatingTorus() {
  const mesh = useRef()

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.x = state.clock.elapsedTime * 0.15
      mesh.current.rotation.y = state.clock.elapsedTime * 0.1
      mesh.current.position.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.5
    }
  })

  return (
    <mesh ref={mesh} position={[4, 0, -6]}>
      <torusGeometry args={[2.2, 0.06, 16, 80]} />
      <meshBasicMaterial color="#7c3aed" wireframe transparent opacity={0.35} />
    </mesh>
  )
}

function FloatingIco() {
  const mesh = useRef()

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.x = state.clock.elapsedTime * 0.12
      mesh.current.rotation.z = state.clock.elapsedTime * 0.08
      mesh.current.position.y = Math.sin(state.clock.elapsedTime * 0.35 + 1) * 0.6
    }
  })

  return (
    <mesh ref={mesh} position={[-5, 1, -8]}>
      <icosahedronGeometry args={[1.6, 1]} />
      <meshBasicMaterial color="#06b6d4" wireframe transparent opacity={0.28} />
    </mesh>
  )
}

export default function StarsBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 1], fov: 75 }}
        gl={{ alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Stars />
        <FloatingTorus />
        <FloatingIco />
      </Canvas>
    </div>
  )
}
