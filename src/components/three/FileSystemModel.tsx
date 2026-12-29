import { useMemo, useRef } from "react";
import { Quaternion, Vector3, type Group, type Mesh } from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { useSceneTime } from "./useSceneTime";

const META = new Vector3(0, 1.05, 0);
const CLIENT = new Vector3(0, -0.15, 1);
const NODES = [new Vector3(-1.5, -0.75, 0), new Vector3(0, -0.75, -1.2), new Vector3(1.5, -0.75, 0)];
const UP = new Vector3(0, 1, 0);

// Blocks travel between the client and the data nodes; requests go to the metadata server.
const ROUTES = [
  ...NODES.map((node) => ({ from: CLIENT, to: node, size: 0.14, white: true })),
  ...NODES.map((node) => ({ from: node, to: META, size: 0.07, white: false })),
  { from: CLIENT, to: META, size: 0.07, white: false },
];

const Link = ({ from, to }: { from: Vector3; to: Vector3 }) => {
  const { middle, turn, length } = useMemo(() => {
    const direction = to.clone().sub(from);
    return {
      middle: from.clone().lerp(to, 0.5),
      length: direction.length(),
      turn: new Quaternion().setFromUnitVectors(UP, direction.normalize()),
    };
  }, [from, to]);
  return (
    <mesh position={middle} quaternion={turn}>
      <cylinderGeometry args={[0.012, 0.012, length, 8]} />
      <meshStandardMaterial color="#9a9a9a" />
    </mesh>
  );
};

const Server = ({ position, color }: { position: Vector3; color: string }) => {
  const body = useMemo(() => new RoundedBoxGeometry(0.72, 0.72, 0.5, 3, 0.05), []);
  return (
    <group position={position}>
      <mesh geometry={body}>
        <meshStandardMaterial color="#2a2a30" roughness={0.4} metalness={0.3} />
      </mesh>
      {[0.2, 0, -0.2].map((y) => (
        <mesh key={y} position={[0, y, 0.255]}>
          <boxGeometry args={[0.56, 0.1, 0.02]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
        </mesh>
      ))}
    </group>
  );
};

/** Metadata server above three data nodes, with file blocks moving between them and a client. */
const FileSystemModel = ({ color }: { color: string }) => {
  const root = useRef<Group>(null);
  const packets = useRef<(Mesh | null)[]>([]);

  useSceneTime((time) => {
    if (root.current) root.current.rotation.y = Math.sin(time * 0.35) * 0.4;
    ROUTES.forEach(({ from, to }, i) => {
      const progress = (time * 0.35 + i * 0.29 + 0.3) % 1;
      packets.current[i]?.position.lerpVectors(from, to, progress);
    });
  });

  return (
    <group ref={root} scale={0.92}>
      <mesh position={META}>
        <octahedronGeometry args={[0.48]} />
        <meshStandardMaterial color={color} roughness={0.25} metalness={0.3} flatShading />
      </mesh>
      <mesh position={CLIENT}>
        <sphereGeometry args={[0.2, 32, 24]} />
        <meshStandardMaterial color="#ffffff" roughness={0.4} />
      </mesh>
      {NODES.map((node) => <Server key={node.x} position={node} color={color} />)}
      {ROUTES.map((route, i) => (
        <group key={i}>
          <Link from={route.from} to={route.to} />
          <mesh ref={(m) => { packets.current[i] = m; }}>
            <boxGeometry args={[route.size, route.size, route.size]} />
            <meshStandardMaterial color={route.white ? "#ffffff" : color} emissive={color} emissiveIntensity={0.4} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

export default FileSystemModel;
