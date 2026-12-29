import { useMemo } from "react";
import Particles from "@tsparticles/react";
import type { ISourceOptions } from "@tsparticles/engine";

const ParticlesBackground = () => {
  const options: ISourceOptions = useMemo(
    () => ({
      fullScreen: { enable: true, zIndex: -1 },
      background: { color: "#000000" },
      particles: {
        number: { value: 160, density: { enable: true } },
        color: { value: "#ffffff" },
        size: { value: { min: 1, max: 3 } },
        opacity: {
          value: { min: 0.1, max: 1 },
          animation: { enable: true, speed: 1, sync: false },
        },
        move: { enable: true, speed: 0.4, random: true },
        links: { enable: false },
      },
      interactivity: {
        detectsOn: "window",
        events: {
          onHover: { enable: true, mode: "bubble" },
          onClick: { enable: false, mode: "repulse" },
        },
        modes: {
          bubble: { distance: 250, size: 4, duration: 2, opacity: 1 },
          repulse: { distance: 400, duration: 0.4 },
        },
      },
    }),
    []
  );

  return (
    <div className="fixed inset-0 -z-50 pointer-events-none">
    <Particles id="starfield" options={options} className="h-full w-full"/>
    </div>
  );
};

export default ParticlesBackground;