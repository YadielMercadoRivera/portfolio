import { useSwiper } from "swiper/react";
import { useTranslation } from "./Translate";
import { PROJECTS } from "./projects";
import { SLIDE } from "./slides";

const ProjectGrid = () => {
  const { GetTranslatedText } = useTranslation();
  const swiper = useSwiper();

  return (
    <div className="flex flex-col items-center font-text">
      <h1 className="text-5xl font-bold mb-8">{GetTranslatedText("projectList")}</h1>

      <div className="grid grid-cols-2 gap-4">
        {PROJECTS.map((project, index) => (
          <button
            key={project.id}
            onClick={() => swiper.slideTo(SLIDE.FIRST_PROJECT + index)}
            className="flex items-center gap-3 px-4 py-3 rounded-lg bg-[#161616] hover:bg-[#222] transition-colors text-left"
          >
            <div className="flex flex-col">
              <span className={`font-title font-bold bg-clip-text text-transparent bg-gradient-to-b ${project.gradient}`}>
                {GetTranslatedText(`title${project.id}`)}
              </span>
              <span className="text-sm text-gray-300">
                {GetTranslatedText(`miniSummary${project.id}`)}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProjectGrid;