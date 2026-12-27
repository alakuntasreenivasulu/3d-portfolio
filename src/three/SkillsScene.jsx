
import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";

const technologies = [
  { name: "REACT", color: "#61dafb", position: [-1.65, 0.9, 0] },
  { name: "JAVASCRIPT", color: "#f7df1e", position: [1.65, 0.9, 0] },
  { name: "PYTHON", color: "#20d9a0", position: [-1.65, -0.9, 0] },
  { name: "NODE.JS", color: "#8cc84b", position: [1.65, -0.9, 0] },
  { name: "THREE.JS", color: "#9c70ff", position: [0, 0, 0.5] },
];

function TechObject({ color, position }) {
  const objectRef = useRef(null);

  useFrame((state) => {
    if (!objectRef.current) return;

    const time = state.clock.elapsedTime;
    objectRef.current.rotation.x = Math.sin(time * 0.5) * 0.15;
    objectRef.current.rotation.y = Math.cos(time * 0.5) * 0.2;
  });

  return (
    <group ref={objectRef} position={position}>
      <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.3}>
        <mesh>
          <icosahedronGeometry args={[0.38, 1]} />
          <meshStandardMaterial
            color={color}
            wireframe
            metalness={0.7}
            roughness={0.2}
            emissive={color}
            emissiveIntensity={0.45}
          />
        </mesh>

        <mesh scale={0.16}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshBasicMaterial color={color} />
        </mesh>
      </Float>
    </group>
  );
}

function SkillsObjects() {
  const groupRef = useRef(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.035;
    }
  });

  return (
    <group ref={groupRef}>
      {technologies.map((tech) => (
        <TechObject key={tech.name} {...tech} />
      ))}
    </group>
  );
}

export default function SkillsScene() {
  return (
    <div className="skills-scene">
      <Canvas
        camera={{ position: [0, 0, 7.5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.2} />
        <pointLight position={[4, 4, 4]} intensity={18} color="#20d9a0" />
        <pointLight position={[-4, -4, 3]} intensity={12} color="#9c70ff" />

        <SkillsObjects />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.35}
        />
      </Canvas>

      <div className="skills-tech-labels">
        {technologies.map((tech) => (
          <span
            key={tech.name}
            className="skills-tech-label"
            style={{ "--tech-color": tech.color }}
          >
            {tech.name}
          </span>
        ))}
      </div>
    </div>
  );
}
