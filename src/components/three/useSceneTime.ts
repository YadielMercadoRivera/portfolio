import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

/** Calls `update` each frame with seconds elapsed, without jumping after the scene was paused. */
export const useSceneTime = (update: (time: number) => void) => {
  const time = useRef(0);
  useFrame((_, delta) => {
    time.current += Math.min(delta, 0.05);
    update(time.current);
  });
};
