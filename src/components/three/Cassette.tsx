import { useMemo, useRef } from "react";
import type { Group, Mesh } from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { useSceneTime } from "./useSceneTime";

const HUB = 0.17;
const FULL = 0.37;
const FLAT: [number, number, number] = [Math.PI / 2, 0, 0]; // turns a cylinder to face the viewer

const Reel = ({ x, setSpin, setTape }: { x: number; setSpin: (g: Group | null) => void; setTape: (m: Mesh | null) => void }) => (
  <group position={[x, 0.12, 0.24]}>
    <mesh ref={setTape} rotation={FLAT}>
      <cylinderGeometry args={[1, 1, 0.03, 48]} />
      <meshStandardMaterial color="#8a5a4a" roughness={0.6} />
    </mesh>
    <group ref={setSpin} position={[0, 0, 0.03]}>
      <mesh>
        <torusGeometry args={[HUB, 0.035, 12, 40]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      {[0, 1, 2].map((i) => (
        <mesh key={i} rotation={[0, 0, (i * Math.PI) / 3]}>
          <boxGeometry args={[HUB * 2, 0.045, 0.04]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      ))}
    </group>
  </group>
);

/** Cassette whose tape winds from one reel to the other and back. */
const Cassette = ({ color }: { color: string }) => {
  const body = useMemo(() => new RoundedBoxGeometry(3.3, 2.1, 0.36, 4, 0.1), []);
  const spins = useRef<(Group | null)[]>([]);
  const tapes = useRef<(Mesh | null)[]>([]);

  useSceneTime((time) => {
    const amount = 0.5 + 0.5 * Math.cos(time * 0.4);
    // Tape area is shared, so the two radii always add up to the same amount of tape.
    [amount, 1 - amount].forEach((share, i) => {
      const radius = Math.sqrt(HUB ** 2 + share * (FULL ** 2 - HUB ** 2));
      tapes.current[i]?.scale.set(radius, 1, radius);
      const spin = spins.current[i];
      if (spin) spin.rotation.z = amount * 12;
    });
  });

  return (
    <group>
      <mesh geometry={body}>
        <meshStandardMaterial color={color} roughness={0.35} metalness={0.15} />
      </mesh>
      <mesh position={[0, 0.17, 0.185]}>
        <boxGeometry args={[2.85, 1.4, 0.03]} />
        <meshStandardMaterial color="#d9d6ff" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.72, 0.205]}>
        <boxGeometry args={[2.5, 0.05, 0.01]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0, 0.12, 0.205]}>
        <boxGeometry args={[2.05, 0.86, 0.03]} />
        <meshStandardMaterial color="#15122e" roughness={0.3} />
      </mesh>
      {[-0.5, 0.5].map((x, i) => (
        <Reel key={x} x={x} setSpin={(g) => { spins.current[i] = g; }} setTape={(m) => { tapes.current[i] = m; }} />
      ))}
      <mesh position={[0, -0.82, 0.2]}>
        <boxGeometry args={[1.9, 0.36, 0.08]} />
        <meshStandardMaterial color="#363379" />
      </mesh>
      {[[-1.5, 0.9], [1.5, 0.9], [-1.5, -0.9], [1.5, -0.9]].map(([x, y]) => (
        <mesh key={`${x},${y}`} position={[x, y, 0.185]} rotation={FLAT}>
          <cylinderGeometry args={[0.055, 0.055, 0.03, 20]} />
          <meshStandardMaterial color="#1c1a3d" metalness={0.6} />
        </mesh>
      ))}
    </group>
  );
};

export default Cassette;
