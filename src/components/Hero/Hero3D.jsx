import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line, Float } from '@react-three/drei';
import { useReducedMotion } from 'framer-motion';

const VIOLET = '#6d5dfb';
const CYAN = '#27d3d8';

/** Evenly distributes `count` points on a unit sphere (golden-angle spiral). */
const fibonacciSphere = (count) => {
  const points = [];
  const phi = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i += 1) {
    const y = 1 - (i / (count - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const theta = phi * i;
    points.push([Math.cos(theta) * radius, y, Math.sin(theta) * radius]);
  }
  return points;
};

/** Connects each node to its two geometrically nearest neighbours. */
const buildEdges = (points, neighbours = 2) => {
  const edges = [];
  const seen = new Set();
  points.forEach((point, i) => {
    const distances = points
      .map((other, j) => ({ j, d: i === j ? Infinity : Math.hypot(point[0] - other[0], point[1] - other[1], point[2] - other[2]) }))
      .sort((a, b) => a.d - b.d)
      .slice(0, neighbours);
    distances.forEach(({ j }) => {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (!seen.has(key)) {
        seen.add(key);
        edges.push([point, points[j]]);
      }
    });
  });
  return edges;
};

const Network = ({ spin }) => {
  const groupRef = useRef(null);
  const nodes = useMemo(() => fibonacciSphere(16).map((p) => p.map((v) => v * 1.7)), []);
  const edges = useMemo(() => buildEdges(nodes, 2), [nodes]);

  useFrame((_, delta) => {
    if (groupRef.current && spin) {
      groupRef.current.rotation.y += delta * 0.06;
      groupRef.current.rotation.x += delta * 0.012;
    }
  });

  return (
    <group ref={groupRef}>
      {/* the core — a quiet architectural volume at the centre */}
      <mesh>
        <icosahedronGeometry args={[0.62, 0]} />
        <meshStandardMaterial color={VIOLET} wireframe transparent opacity={0.5} roughness={0.4} metalness={0.3} />
      </mesh>

      {edges.map(([a, b], index) => (
        <Line key={index} points={[a, b]} color="#ffffff" transparent opacity={0.16} lineWidth={1} />
      ))}

      {nodes.map((position, index) => (
        <mesh key={index} position={position}>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshStandardMaterial
            color={index % 3 === 0 ? CYAN : VIOLET}
            emissive={index % 3 === 0 ? CYAN : VIOLET}
            emissiveIntensity={0.35}
            roughness={0.35}
            metalness={0.5}
          />
        </mesh>
      ))}
    </group>
  );
};

/**
 * A quiet, luxury-architecture visualization for the hero — a floating
 * geometric network rather than a gaming or sci-fi scene. Rotation is
 * slow and continuous; reduced-motion users get a static composition.
 */
const Hero3D = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.4], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <ambientLight intensity={0.65} />
      <pointLight position={[4, 3, 4]} intensity={90} color={VIOLET} />
      <pointLight position={[-4, -2, 3]} intensity={70} color={CYAN} />
      <Float speed={shouldReduceMotion ? 0 : 1.1} floatIntensity={0.5} rotationIntensity={0.12}>
        <Network spin={!shouldReduceMotion} />
      </Float>
    </Canvas>
  );
};

export default Hero3D;
