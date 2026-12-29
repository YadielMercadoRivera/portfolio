import { useRef, useSyncExternalStore, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MathUtils, type Group } from "three";
import type { ProjectId } from "../projects";
import Cassette from "./Cassette";
import CodeEditorModel from "./CodeEditorModel";
import CollarTag from "./CollarTag";
import FileSystemModel from "./FileSystemModel";

const MODELS = { TSUKUMO: Cassette, CODEEDIT: CodeEditorModel, DFS: FileSystemModel, HUELLITAS: CollarTag };

const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const subscribeMotion = (onChange: () => void) => {
  motionQuery.addEventListener("change", onChange);
  return () => motionQuery.removeEventListener("change", onChange);
};

/** Turns the object slightly toward the pointer. */
const PointerTilt = ({ children }: { children: ReactNode }) => {
  const group = useRef<Group>(null);
  useFrame(({ pointer }, delta) => {
    if (!group.current) return;
    const { rotation } = group.current;
    rotation.x = MathUtils.damp(rotation.x, 0.12 - pointer.y * 0.25, 4, delta);
    rotation.y = MathUtils.damp(rotation.y, -0.35 + pointer.x * 0.5, 4, delta);
  });
  return <group ref={group} rotation={[0.12, -0.35, 0]}>{children}</group>;
};

type ProjectSceneProps = { id: ProjectId; color: string; active: boolean };

const ProjectScene = ({ id, color, active }: ProjectSceneProps) => {
  const reducedMotion = useSyncExternalStore(subscribeMotion, () => motionQuery.matches);
  const Model = MODELS[id];

  return (
    <Canvas
      camera={{ position: [0, 0, 4.8], fov: 40 }}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
      // "demand" draws a still image: used off-screen and for reduced motion.
      frameloop={active && !reducedMotion ? "always" : "demand"}
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 4, 6]} intensity={2.4} />
      <pointLight position={[-4, -2, 3]} color={color} intensity={40} />
      <PointerTilt>
        <Model color={color} />
      </PointerTilt>
    </Canvas>
  );
};

export default ProjectScene;
