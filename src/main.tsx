import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Engine } from "@tsparticles/engine";
import './index.css'
import RealApp from './RealApp.tsx'
import { LanguageProvider } from './components/LanguageContext.tsx'

const engineInit = async (engine: Engine) => {
  console.log("particles engine init fired");
  await loadSlim(engine);
  console.log("particles engine loaded");
};


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ParticlesProvider init={engineInit}>
      <LanguageProvider>
        <RealApp />
      </LanguageProvider>
    </ParticlesProvider>
  </StrictMode>,
)

