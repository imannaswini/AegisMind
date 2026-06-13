import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Line, OrbitControls, Sphere, Stars } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function NetworkCore() {
  const group = useRef(null);

  const { nodes, links } = useMemo(() => {
    const generatedNodes = [];
    const generatedLinks = [];

    for (let i = 0; i < 20; i += 1) {
      const phi = Math.acos(-1 + (2 * i) / 20);
      const theta = Math.sqrt(20 * Math.PI) * phi;
      const position = new THREE.Vector3().setFromSphericalCoords(
        1.65,
        phi,
        theta
      );
      generatedNodes.push(position);
    }

    for (let i = 0; i < generatedNodes.length - 2; i += 2) {
      generatedLinks.push([generatedNodes[i], generatedNodes[i + 2]]);
    }

    return { nodes: generatedNodes, links: generatedLinks };
  }, []);

  useFrame((state) => {
    if (!group.current) {
      return;
    }

    group.current.rotation.y = state.clock.elapsedTime * 0.18;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.26) * 0.12;
  });

  return (
    <group ref={group}>
      <Sphere args={[1.6, 48, 48]}>
        <meshStandardMaterial
          color="#091122"
          roughness={0.2}
          metalness={0.7}
          emissive="#13315f"
          emissiveIntensity={0.35}
          wireframe
        />
      </Sphere>
      <Sphere args={[1.68, 48, 48]}>
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.08} />
      </Sphere>
      {nodes.map((position, index) => (
        <mesh key={index} position={position.toArray()}>
          <sphereGeometry args={[0.04, 24, 24]} />
          <meshBasicMaterial color={index % 2 === 0 ? "#22d3ee" : "#8b5cf6"} />
        </mesh>
      ))}
      {links.map((points, index) => (
        <Line
          key={index}
          points={points}
          color={index % 2 === 0 ? "#22d3ee" : "#3b82f6"}
          lineWidth={0.8}
          transparent
          opacity={0.55}
        />
      ))}
      <mesh rotation-x={Math.PI / 2}>
        <torusGeometry args={[2.1, 0.02, 20, 120]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-[30px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.28),transparent_40%),linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))]">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:28px_28px]" />
      <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }}>
        <color attach="background" args={["#050816"]} />
        <fog attach="fog" args={["#050816", 5, 10]} />
        <ambientLight intensity={1.1} />
        <pointLight position={[3, 4, 5]} intensity={35} color="#22d3ee" />
        <pointLight position={[-4, -2, 2]} intensity={24} color="#8b5cf6" />
        <Stars radius={60} depth={30} count={2500} factor={2.4} saturation={0} fade speed={0.6} />
        <Float speed={1.6} rotationIntensity={0.2} floatIntensity={0.5}>
          <NetworkCore />
        </Float>
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          autoRotate
          autoRotateSpeed={0.7}
        />
      </Canvas>
      <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between rounded-[24px] border border-white/10 bg-slate-950/50 px-4 py-3 text-xs uppercase tracking-[0.26em] text-slate-300 backdrop-blur-xl">
        <span>Threat mesh online</span>
        <span className="text-cyber-cyan">Telemetry streaming</span>
      </div>
    </div>
  );
}
