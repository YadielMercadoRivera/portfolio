import type { CSSProperties } from "react";
import { useTranslation } from "./Translate";
import type { ProjectInfo } from "./projects";
import { projectHref } from "./route";
import { getScreenshots } from "./screenshots";

/** Short project summary shown in the main slider. */
const Project = ({ project }: { project: ProjectInfo }) => {
  const { GetTranslatedText } = useTranslation();
  const { id, slug, gradient, color, figures } = project;
  const imageStyle = figures ? "bg-white object-contain p-1" : "object-cover";
  const screenshots = getScreenshots(slug).slice(0, 3);

  return (
    <article
      style={{ "--accent": color } as CSSProperties}
      className="w-[90vw] max-w-xl rounded-xl border border-gray-800 bg-[#161616]/90 font-text"
    >
      <div className="flex flex-col items-center px-5 py-6">
        <h2 className={`text-4xl md:text-5xl font-title font-bold bg-clip-text text-transparent bg-gradient-to-b ${gradient}`}>
          {GetTranslatedText(`title${id}`)}
        </h2>
        <p className="mt-1 text-sm uppercase text-gray-300">{GetTranslatedText(`miniSummary${id}`)}</p>
        <p className="mt-5 text-left text-base leading-relaxed">{GetTranslatedText(`card${id}`)}</p>

        {screenshots.length > 0 && (
          <div className="mt-5 grid w-full auto-cols-fr grid-flow-col gap-2">
            {screenshots.map((src) => (
              <img key={src} src={src} alt="" loading="lazy" className={`w-full rounded-xl ${imageStyle} ${screenshots.length > 2 ? "aspect-square" : "aspect-4/3 object-top"}`} />
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-gray-800 py-4">
        <a
          href={projectHref(slug)}
          className="inline-block rounded-lg border-2 border-(--accent) px-5 py-2 text-base text-white
                     hover:bg-(--accent)/30 transition-colors"
        >
          {GetTranslatedText("viewPage")}
        </a>
      </div>
    </article>
  );
};

export default Project;
