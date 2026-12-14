import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'

function Sphere() {
  const meshRef  = useRef()
  const ringRef  = useRef()
  const ring2Ref = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.25
      meshRef.current.rotation.x = Math.sin(t * 0.3) * 0.15
      meshRef.current.position.y = Math.sin(t * 0.5) * 0.15
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.18
      ringRef.current.rotation.x = 1.1 + Math.sin(t * 0.2) * 0.05
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.12
      ring2Ref.current.rotation.y =  t * 0.08
    }
  })

  return (
    <group>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.1, 3]} />
        <meshStandardMaterial
          color="#7c3aed"
          wireframe={false}
          emissive="#4c1d95"
          emissiveIntensity={0.6}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      <mesh ref={ring2Ref}>
        <icosahedronGeometry args={[1.35, 1]} />
        <meshBasicMaterial color="#06b6d4" wireframe transparent opacity={0.25} />
      </mesh>

      <mesh ref={ringRef} rotation={[1.1, 0, 0]}>
        <torusGeometry args={[1.65, 0.025, 12, 80]} />
        <meshBasicMaterial color="#7c3aed" transparent opacity={0.7} />
      </mesh>

      <mesh rotation={[0.4, 0.6, 0]}>
        <torusGeometry args={[1.85, 0.018, 12, 80]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.45} />
      </mesh>

      <ambientLight intensity={0.3} />
      <pointLight position={[3, 3, 3]}   color="#7c3aed" intensity={2.5} />
      <pointLight position={[-3, -2, 2]} color="#06b6d4" intensity={1.5} />
    </group>
  )
}

export default function HeroOrb() {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 3.5], fov: 50 }} gl={{ alpha: true }} style={{ background: 'transparent' }}>
        <Sphere />
      </Canvas>
    </div>
  )
}
