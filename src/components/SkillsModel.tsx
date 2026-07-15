"use client"

import { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float } from "@react-three/drei"
import * as THREE from "three"

function TorusKnotMesh() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame(() => {
    if (!meshRef.current) return
    meshRef.current.rotation.y += 0.006
    meshRef.current.rotation.x += 0.002
  })

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <mesh ref={meshRef}>
        {/* TorusKnot: radius, tube thickness, tubular segments, radial segments */}
        <torusKnotGeometry args={[1, 0.3, 120, 16]} />
        <meshStandardMaterial
          color="#34d399"
          wireframe
          transparent
          opacity={0.7}
        />
      </mesh>
    </Float>
  )
}

export default function SkillsModel() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      gl={{ alpha: true }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[4, 4, 4]}   intensity={2}   color="#34d399" />
      <pointLight position={[-4, -2, -4]} intensity={0.8} color="#059669" />
      <TorusKnotMesh />
    </Canvas>
  )
}
