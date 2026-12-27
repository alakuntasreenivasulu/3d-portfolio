
import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Sparkles,
  MeshDistortMaterial,
  Environment,
} from "@react-three/drei";

import * as THREE from "three";

function Core() {
  const coreRef = useRef(null);
  const groupRef = useRef(null);

  useFrame((state, delta) => {
    if (!coreRef.current || !groupRef.current) return;

    coreRef.current.rotation.x += delta * 0.15;
    coreRef.current.rotation.y += delta * 0.25;

    const targetX = state.pointer.x * 0.25;
    const targetY = state.pointer.y * 0.2;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetX,
      0.04
    );

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -targetY,
      0.04
    );
  });

  return (
    <group ref={groupRef}>
      <Float
        speed={2}
        rotationIntensity={0.4}
        floatIntensity={0.7}
      >
        {/* Main glass core */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.15, 2]} />

          <MeshDistortMaterial
            color="#20d9a0"
            roughness={0.12}
            metalness={0.65}
            distort={0.32}
            speed={2}
            transparent
            opacity={0.85}
          />
        </mesh>

        {/* Inner glowing wireframe */}
        <mesh scale={1.13}>
          <icosahedronGeometry args={[1.15, 1]} />
          <meshBasicMaterial
            color="#9c70ff"
            wireframe
            transparent
            opacity={0.38}
          />
        </mesh>

        {/* Center light */}
        <mesh scale={0.35}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshBasicMaterial
            color="#d5fff0"
            transparent
            opacity={0.8}
          />
        </mesh>
      </Float>

      {/* Orbital rings */}
      <mesh rotation={[1.1, 0.3, 0.4]}>
        <torusGeometry args={[1.75, 0.012, 16, 150]} />
        <meshStandardMaterial
          color="#20d9a0"
          emissive="#20d9a0"
          emissiveIntensity={2}
        />
      </mesh>

      <mesh rotation={[0.4, 1.1, 0.7]}>
        <torusGeometry args={[2, 0.009, 16, 150]} />
        <meshStandardMaterial
          color="#9c70ff"
          emissive="#9c70ff"
          emissiveIntensity={2}
        />
      </mesh>

      <mesh rotation={[1.7, 0.5, 1.2]}>
        <torusGeometry args={[2.2, 0.008, 16, 150]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#20d9a0"
          emissiveIntensity={0.8}
        />
      </mesh>

      {/* Orbiting accent sphere */}
      <OrbitingSphere />
    </group>
  );
}

function OrbitingSphere() {
  const sphereRef = useRef(null);

  useFrame((state) => {
    if (!sphereRef.current) return;

    const t = state.clock.elapsedTime;

    sphereRef.current.position.x = Math.cos(t * 0.8) * 2;
    sphereRef.current.position.z = Math.sin(t * 0.8) * 2;
    sphereRef.current.position.y = Math.sin(t * 1.2) * 0.6;
  });

  return (
    <mesh ref={sphereRef}>
      <sphereGeometry args={[0.09, 24, 24]} />
      <meshStandardMaterial
        color="#20d9a0"
        emissive="#20d9a0"
        emissiveIntensity={3}
      />
    </mesh>
  );
}

function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.7} />

      <pointLight
        position={[4, 3, 4]}
        color="#20d9a0"
        intensity={35}
      />

      <pointLight
        position={[-4, -2, 2]}
        color="#9c70ff"
        intensity={25}
      />

      <spotLight
        position={[0, 5, 5]}
        intensity={2}
        color="#ffffff"
      />

      <Core />

      <Sparkles
        count={100}
        scale={7}
        size={2}
        speed={0.35}
        color="#20d9a0"
        opacity={0.7}
      />

      <Sparkles
        count={50}
        scale={6}
        size={1.5}
        speed={0.2}
        color="#9c70ff"
        opacity={0.6}
      />

      <Environment preset="city" />
    </>
  );
}

export default function Scene() {
  return (
    <Canvas
      camera={{
        position: [0, 0, 7],
        fov: 45,
      }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: true,
      }}
      style={{
        width: "100%",
        height: "100%",
      }}
    >
      <SceneContent />
    </Canvas>
  );
}
