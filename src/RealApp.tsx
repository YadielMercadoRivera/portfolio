import { useState } from "react";
import { Keyboard, Mousewheel, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

import ParticlesBackground from "./components/ParticlesBackground";
import Navbar from "./components/Navbar";
import Intro from "./components/Intro";
import AboutMe from "./components/AboutMe";
import TechSkills from "./components/TechSkills";
import ProjectGrid from "./components/ProjectGrid";
import Project from "./components/Project";
import ProjectPage from "./components/ProjectPage";
import Portfolio from "./components/Portfolio";
import Contacts from "./components/Contacts";
import { useTranslation } from "./components/Translate";
import { PROJECTS } from "./components/projects";
import { HOME_HREF, useProjectSlug } from "./components/route";
import { SLIDE } from "./components/slides";

import 'swiper/css';
import 'swiper/css/pagination';
import './styles.css';
import './index.css';

const cardSlide = (slug: string | null) => {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  return index < 0 ? SLIDE.INTRO : SLIDE.FIRST_PROJECT + index;
};

const RealApp = () => {
  const { GetTranslatedText } = useTranslation();
  const slug = useProjectSlug();
  const project = PROJECTS.find((p) => p.slug === slug);

  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  // Where the main slider starts when it comes back: the card of the last project opened.
  const [startSlide, setStartSlide] = useState(() => cardSlide(slug));
  const [lastSlug, setLastSlug] = useState(slug);
  if (slug !== lastSlug) {
    setLastSlug(slug);
    if (slug !== null) setStartSlide(cardSlide(slug));
  }

  const goToSlide = (index: number) => {
    if (slug === null) {
      swiper?.slideTo(index);
    } else {
      setStartSlide(index);
      window.location.hash = HOME_HREF;
    }
  };

  return (
    <>
      <ParticlesBackground />
      <Navbar goToSlide={goToSlide} />

      {project && <ProjectPage key={project.id} project={project} />}

      {slug !== null && !project && (
        <div className="flex h-dvh flex-col items-center justify-center gap-6 px-6 text-center text-white">
          <p className="max-w-xl">{GetTranslatedText("error")}</p>
          <a href={HOME_HREF} className="rounded-lg border border-white px-5 py-2 hover:opacity-70">
            {GetTranslatedText("home")}
          </a>
        </div>
      )}

      {slug === null && (
        <Swiper
          onSwiper={setSwiper}
          initialSlide={startSlide}
          direction={'vertical'}
          slidesPerView={1}
          mousewheel={true}
          keyboard={{ enabled: true }}
          pagination={{ clickable: true }}
          modules={[Keyboard, Mousewheel, Pagination]}
          style={{ height: '100vh' }}
          className="mySwiper"
        >
          <SwiperSlide><Intro /></SwiperSlide>
          <SwiperSlide><AboutMe /></SwiperSlide>
          <SwiperSlide><TechSkills /></SwiperSlide>
          <SwiperSlide><ProjectGrid /></SwiperSlide>
          {PROJECTS.map((p) => (
            <SwiperSlide key={p.id}>
              <Project project={p} />
            </SwiperSlide>
          ))}
          <SwiperSlide><Portfolio /></SwiperSlide>
          <SwiperSlide><Contacts /></SwiperSlide>
        </Swiper>
      )}
    </>
  );
};

export default RealApp;
