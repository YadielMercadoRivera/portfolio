import { useRef } from "react";
import { SphereGeometry, type Group, type Mesh, type MeshStandardMaterial } from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { useSceneTime } from "./useSceneTime";

// x, y, width, height of the main pad and the four toes, pointing up.
const PADS = [
  [0, -0.14, 0.27, 0.21],
  [-0.34, 0.1, 0.1, 0.14],
  [-0.13, 0.31, 0.11, 0.15],
  [0.13, 0.31, 0.11, 0.15],
  [0.34, 0.1, 0.1, 0.14],
];
const PAW = mergeGeometries(
  PADS.map(([x, y, width, height]) => new SphereGeometry(1, 24, 16).scale(width, height, 0.07).translate(x, y, 0))
);

// Prints walk around the tag, leaving a gap at the top for the ring.
const PRINT_COUNT = 10;
const PRINTS = Array.from({ length: PRINT_COUNT }, (_, i) => {
  const angle = ((125 + (290 * i) / (PRINT_COUNT - 1)) * Math.PI) / 180;
  const side = i % 2 === 0 ? 1.06 : 0.94; // left and right feet
  return {
    x: 1.75 * side * Math.cos(angle),
    y: 1.35 * side * Math.sin(angle),
    turn: Math.atan2(1.35 * Math.cos(angle), -1.75 * Math.sin(angle)) - Math.PI / 2,
  };
});
const STEPS_PER_SECOND = 2;

/** Pet collar tag swinging from its ring while a trail of paw prints lights up around it. */
const CollarTag = ({ color }: { color: string }) => {
  const swing = useRef<Group>(null);
  const prints = useRef<(Mesh | null)[]>([]);

  useSceneTime((time) => {
    if (swing.current) {
      swing.current.rotation.z = Math.sin(time * 1.8) * 0.2;
      swing.current.rotation.y = Math.sin(time * 1.1) * 0.3;
    }
    const step = time * STEPS_PER_SECOND + PRINT_COUNT - 1;
    prints.current.forEach((print, i) => {
      if (!print) return;
      const age = (((step - i) % PRINT_COUNT) + PRINT_COUNT) % PRINT_COUNT;
      const glow = Math.exp(-age * 0.35);
      const material = print.material as MeshStandardMaterial;
      material.emissiveIntensity = glow;
      material.opacity = 0.15 + 0.85 * glow;
    });
  });

  return (
    <group>
      <group ref={swing} position={[0, 1.3, 0]}>
        <mesh position={[0, -0.14, 0]} rotation={[0, 0.5, 0]}>
          <torusGeometry args={[0.2, 0.035, 12, 40]} />
          <meshStandardMaterial color="#e8e8e8" roughness={0.3} metalness={0.3} />
        </mesh>
        <mesh position={[0, -0.42, 0]}>
          <torusGeometry args={[0.13, 0.055, 12, 32]} />
          <meshStandardMaterial color={color} roughness={0.35} metalness={0.2} />
        </mesh>
        <group position={[0, -1.35, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.85, 0.85, 0.12, 64]} />
            <meshStandardMaterial color={color} roughness={0.35} metalness={0.2} />
          </mesh>
          <mesh>
            <torusGeometry args={[0.85, 0.075, 16, 64]} />
            <meshStandardMaterial color="#d0f1bf" roughness={0.3} metalness={0.2} />
          </mesh>
          <mesh geometry={PAW} position={[0, -0.05, 0.07]} scale={1.25}>
            <meshStandardMaterial color="#3f3a10" roughness={0.6} />
          </mesh>
        </group>
      </group>

      {PRINTS.map(({ x, y, turn }, i) => (
        <mesh
          key={i}
          ref={(m) => { prints.current[i] = m; }}
          geometry={PAW}
          position={[x, y, -0.2]}
          rotation={[0, 0, turn]}
          scale={0.36}
        >
          <meshStandardMaterial color={color} emissive="#d0f1bf" transparent />
        </mesh>
      ))}
    </group>
  );
};

export default CollarTag;
