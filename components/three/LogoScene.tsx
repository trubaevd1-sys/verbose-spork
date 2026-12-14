"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef, type ReactNode, type RefObject } from "react";
import * as THREE from "three";
import { MARK_CENTER, MARK_POLYGONS, MARK_SCALE } from "./logo-geometry";

type SceneProps = {
  /** Полегшений режим для мобільних: менше полігонів, DPR ≤ 1.5, без env-карти */
  lite: boolean;
  /** Ref з нормалізованою позицією курсора (-1..1), оновлюється ззовні */
  pointer: RefObject<{ x: number; y: number }>;
  /** Чи видима сцена (поза екраном рендер зупиняється) */
  active: boolean;
  onReady?: () => void;
};

const VIOLET = new THREE.Color("#8B5CF6");
const CYAN = new THREE.Color("#06B6D4");

function toShape(points: Array<[number, number]>): THREE.Shape {
  const shape = new THREE.Shape();
  points.forEach(([x, y], i) => {
    const px = (x - MARK_CENTER[0]) * MARK_SCALE;
    const py = -(y - MARK_CENTER[1]) * MARK_SCALE;
    if (i === 0) shape.moveTo(px, py);
    else shape.lineTo(px, py);
  });
  shape.closePath();
  return shape;
}

function starShape(r: number): THREE.Shape {
  const s = new THREE.Shape();
  const k = r * 0.16;
  s.moveTo(0, r);
  s.quadraticCurveTo(k, k, r, 0);
  s.quadraticCurveTo(k, -k, 0, -r);
  s.quadraticCurveTo(-k, -k, -r, 0);
  s.quadraticCurveTo(-k, k, 0, r);
  return s;
}

function Monogram({ lite }: { lite: boolean }) {
  const geometry = useMemo(() => {
    const shapes = MARK_POLYGONS.map(toShape);
    const g = new THREE.ExtrudeGeometry(shapes, {
      depth: 0.42,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.045,
      bevelSegments: lite ? 1 : 4,
      curveSegments: 1,
    });
    g.center();
    return g;
  }, [lite]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <mesh geometry={geometry} castShadow={false}>
      <meshPhysicalMaterial
        color="#F2F2F7"
        roughness={0.28}
        metalness={0.15}
        clearcoat={lite ? 0 : 1}
        clearcoatRoughness={0.2}
      />
    </mesh>
  );
}

function Orbit({ lite }: { lite: boolean }) {
  const star = useRef<THREE.Group>(null);
  const R = 3.6;

  const ring = useMemo(() => {
    const g = new THREE.TorusGeometry(R, 0.055, lite ? 6 : 12, lite ? 96 : 200);
    // Градієнт фіолетовий → бірюзовий → фіолетовий уздовж кільця
    const pos = g.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const angle = Math.atan2(pos.getY(i), pos.getX(i));
      const t = (Math.cos(angle - 0.6) + 1) / 2;
      c.copy(VIOLET).lerp(CYAN, t);
      colors.set([c.r, c.g, c.b], i * 3);
    }
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return g;
  }, [lite]);

  const starGeo = useMemo(
    () =>
      new THREE.ExtrudeGeometry(starShape(0.34), {
        depth: 0.08,
        bevelEnabled: false,
        curveSegments: 6,
      }),
    [],
  );

  useEffect(
    () => () => {
      ring.dispose();
      starGeo.dispose();
    },
    [ring, starGeo],
  );

  useFrame(({ clock }) => {
    if (!star.current) return;
    const t = clock.getElapsedTime() * 0.35 + 0.9;
    star.current.position.set(Math.cos(t) * R, Math.sin(t) * R, 0);
    star.current.rotation.z = -t * 2;
    const s = 1 + Math.sin(clock.getElapsedTime() * 3) * 0.12;
    star.current.scale.setScalar(s);
  });

  return (
    <group rotation={[1.18, -0.22, -0.42]} scale={[1, 0.92, 1]}>
      <mesh geometry={ring}>
        <meshBasicMaterial vertexColors toneMapped={false} />
      </mesh>
      <group ref={star}>
        {/* зірка завжди «дивиться» на камеру, компенсуючи нахил орбіти */}
        <mesh geometry={starGeo} rotation={[-1.18, 0, 0]}>
          <meshBasicMaterial color="#A78BFA" toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

function Rig({ pointer, children }: { pointer: SceneProps["pointer"]; children: ReactNode }) {
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }, delta) => {
    const g = group.current;
    if (!g) return;
    const t = clock.getElapsedTime();
    const p = pointer.current ?? { x: 0, y: 0 };
    const targetY = Math.sin(t * 0.45) * 0.45 + p.x * 0.55;
    const targetX = Math.sin(t * 0.3) * 0.08 - p.y * 0.3;
    const k = 1 - Math.exp(-delta * 3);
    g.rotation.y += (targetY - g.rotation.y) * k;
    g.rotation.x += (targetX - g.rotation.x) * k;
    g.position.y = Math.sin(t * 0.8) * 0.08;
  });
  return <group ref={group}>{children}</group>;
}

export default function LogoScene({ lite, pointer, active, onReady }: SceneProps) {
  return (
    <Canvas
      dpr={lite ? [1, 1.5] : [1, 2]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 10.5], fov: 38 }}
      gl={{
        antialias: !lite,
        alpha: true,
        powerPreference: lite ? "low-power" : "high-performance",
      }}
      onCreated={() => onReady?.()}
      aria-hidden="true"
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 5, 6]} intensity={1.6} />
      <pointLight position={[-5, -2, 3]} intensity={18} color="#8B5CF6" />
      <pointLight position={[5, -3, 2]} intensity={14} color="#06B6D4" />
      {!lite && (
        <Environment resolution={128} frames={1}>
          <Lightformer intensity={2.2} position={[0, 4, 4]} scale={[10, 2, 1]} />
          <Lightformer intensity={1.4} color="#8B5CF6" position={[-5, 0, 2]} scale={[2, 6, 1]} />
          <Lightformer intensity={1.4} color="#06B6D4" position={[5, 0, 2]} scale={[2, 6, 1]} />
        </Environment>
      )}
      <Rig pointer={pointer}>
        <Monogram lite={lite} />
        <Orbit lite={lite} />
      </Rig>
    </Canvas>
  );
}
