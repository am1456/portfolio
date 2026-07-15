"use client"

import { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float } from "@react-three/drei"
import * as THREE from "three"

function IcoMesh() {
  const meshRef = useRef<THREE.Mesh>(null)

  // Called every frame — rotates the mesh slowly
  useFrame(() => {
    if (!meshRef.current) return
    meshRef.current.rotation.y += 0.004
    meshRef.current.rotation.x += 0.001
  })

  return (
    <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.6}>
      <mesh ref={meshRef}>
        {/* icosahedron: radius=1.8, detail=1 (more triangles = richer wireframe) */}
        <icosahedronGeometry args={[1.8, 1]} />
        <meshStandardMaterial
          color="#34d399"
          wireframe
          transparent
          opacity={0.75}
        />
      </mesh>
    </Float>
  )
}

export default function HeroModel() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      gl={{ alpha: true }}          // transparent background
      style={{ background: "transparent" }}
    >
      {/* Soft base light */}
      <ambientLight intensity={0.3} />
      {/* Green point light gives the emerald glow */}
      <pointLight position={[4, 4, 4]} intensity={2} color="#34d399" />
      <pointLight position={[-4, -2, -4]} intensity={0.8} color="#059669" />
      <IcoMesh />
    </Canvas>
  )
}
