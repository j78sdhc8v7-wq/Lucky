'use client';

import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Signature hero object: a slowly rotating, gently distorting brushed-gold
 * form with studio-style reflections (built from Lightformers — no external
 * HDR fetch), plus a sparse drift of gold shards for depth.
 * Single distort mesh + one instanced mesh; DPR capped at 1.75.
 */

function GoldForm() {
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    // idle rotation + mouse parallax (pointer is [-1, 1])
    g.rotation.y += delta * 0.12;
    const tx = state.pointer.y * 0.18;
    const ty = state.pointer.x * 0.3;
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, tx, 0.04);
    g.position.x = THREE.MathUtils.lerp(g.position.x, ty * 0.4, 0.04);
  });

  return (
    <group ref={group}>
      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
        <mesh>
          <icosahedronGeometry args={[1.7, 48]} />
          <MeshDistortMaterial
            color="#C9A84C"
            metalness={1}
            roughness={0.24}
            distort={0.32}
            speed={1.5}
            envMapIntensity={1.4}
          />
        </mesh>
      </Float>
    </group>
  );
}

const SHARD_COUNT = 140;

function GoldShards() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const seeds = useMemo(
    () =>
      Array.from({ length: SHARD_COUNT }, () => ({
        radius: 2.6 + Math.random() * 4.2,
        angle: Math.random() * Math.PI * 2,
        y: (Math.random() - 0.5) * 5,
        speed: 0.02 + Math.random() * 0.06,
        scale: 0.015 + Math.random() * 0.05,
        wobble: Math.random() * Math.PI * 2,
      })),
    []
  );

  useFrame((state) => {
    const m = mesh.current;
    if (!m) return;
    const t = state.clock.elapsedTime;
    const px = state.pointer.x * 0.5;
    const py = state.pointer.y * 0.3;
    seeds.forEach((s, i) => {
      const a = s.angle + t * s.speed;
      dummy.position.set(
        Math.cos(a) * s.radius + px,
        s.y + Math.sin(t * 0.4 + s.wobble) * 0.25 + py,
        Math.sin(a) * s.radius - 1.5
      );
      dummy.rotation.set(t * s.speed * 8, a, s.wobble);
      dummy.scale.setScalar(s.scale);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, SHARD_COUNT]} frustumCulled={false}>
      <octahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color="#E4CE8A" metalness={1} roughness={0.3} envMapIntensity={1.2} />
    </instancedMesh>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
      aria-hidden
    >
      <ambientLight intensity={0.35} />
      <GoldForm />
      <GoldShards />
      {/* Studio reflections built from lightformers — zero network requests */}
      <Environment resolution={256} frames={1}>
        <Lightformer intensity={2.2} position={[4, 3, 3]} scale={[4, 6, 1]} color="#fff6df" />
        <Lightformer intensity={1.2} position={[-5, -1, -2]} scale={[5, 3, 1]} color="#E4CE8A" />
        <Lightformer intensity={0.8} position={[0, 5, -4]} scale={[8, 2, 1]} color="#ffffff" />
        <Lightformer intensity={0.5} position={[0, -4, 2]} scale={[6, 2, 1]} color="#C9A84C" />
      </Environment>
    </Canvas>
  );
}
