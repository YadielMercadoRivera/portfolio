import { Component, lazy, Suspense, type CSSProperties, type ReactNode } from "react";
import { A11y, Keyboard, Mousewheel, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import arrowBackIcon from "../assets/icons/arrow_back.svg";
import descriptionIcon from "../assets/icons/description.svg";
import openInNewIcon from "../assets/icons/open_in_new.svg";
import githubIcon from "../assets/icons/github.svg";
import itchioIcon from "../assets/icons/itchio.svg";
import Icon from "./Icon";
import ProjectDiagram from "./ProjectDiagram";
import { useTranslation } from "./Translate";
import type { ProjectInfo } from "./projects";
import { HOME_HREF } from "./route";
import { getEarlyDesigns, getScreenshots } from "./screenshots";

const ProjectScene = lazy(() => import("./three/ProjectScene"));
const ReactPlayer = lazy(() => import("react-player"));

/** The 3D object is a bonus: if WebGL is unavailable the page works without it. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const GALLERY_SIZE = 3;

const linkIcon = (href: string) => {
  const host = new URL(href).hostname;
  if (host.endsWith("github.com")) return githubIcon;
  if (host.endsWith("itch.io")) return itchioIcon;
  return openInNewIcon;
};

const ProjectPage = ({ project }: { project: ProjectInfo }) => {
  const { GetTranslatedText, GetTranslatedParagraph } = useTranslation();
  const { id, slug, gradient, color, video, hasDiagram, figures, paper } = project;
  const screenshots = getScreenshots(slug);
  const link = GetTranslatedText(`link${id}`);
  const links = [
    ...(paper ? [{ href: paper, icon: descriptionIcon, label: GetTranslatedText("paperLabel") }] : []),
    ...(link !== "null" ? [{ href: link, icon: linkIcon(link), label: GetTranslatedText(`linkLabel${id}`) }] : []),
  ];
  const gradientText = `font-title font-bold bg-clip-text text-transparent bg-gradient-to-b ${gradient}`;
  const heading = (key: string) => (
    <h2 className={`mb-5 text-4xl ${gradientText}`}>{GetTranslatedText(key)}</h2>
  );

  // Swiper needs the slides as direct children, so this returns them instead of being a component.
  const gallerySlides = (headingKey: string, images: string[]) =>
    Array.from({ length: Math.ceil(images.length / GALLERY_SIZE) }, (_, page) => {
      const pageImages = images.slice(page * GALLERY_SIZE, (page + 1) * GALLERY_SIZE);
      const size = pageImages.length > 2 ? "md:max-w-[28vw] xl:max-w-[350px]" : "md:max-w-[42vw] xl:max-w-[540px]";
      return (
        <SwiperSlide key={pageImages[0]}>
          <div className="flex flex-col items-center pt-20">
            {heading(headingKey)}
            <div className="flex max-w-6xl flex-wrap items-center justify-center gap-4 px-4">
              {pageImages.map((src, i) => (
                <a key={src} href={src} target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                  <img
                    src={src}
                    alt={`${GetTranslatedText(`title${id}`)}, ${GetTranslatedText(headingKey)} ${page * GALLERY_SIZE + i + 1}/${images.length}`}
                    loading="lazy"
                    className={`max-h-[22vh] rounded-xl object-contain md:max-h-[60vh] ${size}`}
                  />
                </a>
              ))}
            </div>
          </div>
        </SwiperSlide>
      );
    });

  return (
    <div style={{ "--accent": color, "--swiper-pagination-color": color } as CSSProperties} className="font-text">
      <a
        href={HOME_HREF}
        className="fixed left-4 top-16 z-40 flex items-center gap-2 rounded-lg bg-black/70 px-3 py-2 text-white hover:opacity-70"
      >
        <Icon src={arrowBackIcon} />
        {GetTranslatedText("backToProjects")}
      </a>

      <Swiper
        direction="vertical"
        slidesPerView={1}
        mousewheel
        keyboard={{ enabled: true }}
        pagination={{ clickable: true }}
        modules={[A11y, Keyboard, Mousewheel, Pagination]}
        style={{ height: "100dvh" }}
      >
        <SwiperSlide>
          {({ isActive }) => (
            <div className="flex w-full flex-col items-center px-4">
              <div className="h-[42vh] w-full max-w-3xl" aria-hidden="true">
                <SceneBoundary>
                  <Suspense fallback={null}>
                    <ProjectScene id={id} color={color} active={isActive} />
                  </Suspense>
                </SceneBoundary>
              </div>
              <h1 className={`text-5xl md:text-6xl ${gradientText}`}>{GetTranslatedText(`title${id}`)}</h1>
              <p className="mt-2 text-xl">{GetTranslatedText(`summary${id}`)}</p>
              <p className="text-sm uppercase text-gray-300">{GetTranslatedText(`miniSummary${id}`)}</p>
            </div>
          )}
        </SwiperSlide>

        <SwiperSlide>
          {GetTranslatedParagraph(
            `details${id}`,
            "w-[88vw] max-w-2xl pt-20 text-left text-[13px] leading-snug sm:text-base sm:leading-relaxed md:text-lg [&>span]:mb-3"
          )}
        </SwiperSlide>

        {video && (
          <SwiperSlide>
            {({ isActive, isNext }) => (
              <div className="flex flex-col items-center">
                {heading("videoHeader")}
                <div className="aspect-video w-[92vw] max-w-4xl bg-[#161616]">
                  <Suspense fallback={null}>
                    {/* Starts loading one slide early; pauses when the visitor scrolls back up. */}
                    {(isActive || isNext) && (
                      <ReactPlayer src={video} controls playing={isActive ? undefined : false} width="100%" height="100%" />
                    )}
                  </Suspense>
                </div>
              </div>
            )}
          </SwiperSlide>
        )}

        {hasDiagram && (
          <SwiperSlide>
            <div className="flex flex-col items-center pt-20">
              {heading("diagramHeader")}
              <ProjectDiagram id={id} />
            </div>
          </SwiperSlide>
        )}

        {figures
          ? figures.slice(0, screenshots.length).map((figure, i) => (
              <SwiperSlide key={figure}>
                <div className="flex flex-col items-center pt-20">
                  {heading(figure)}
                  <a href={screenshots[i]} target="_blank" rel="noopener noreferrer">
                    <img
                      src={screenshots[i]}
                      alt={GetTranslatedText(`${figure}Alt`)}
                      loading="lazy"
                      className="max-h-[65vh] max-w-[92vw] rounded-xl bg-white object-contain p-2 md:p-4"
                    />
                  </a>
                  {GetTranslatedText(`${figure}Caption`) !== "null" && (
                    <p className="mt-3 max-w-[88vw] text-sm text-gray-300 md:max-w-2xl">{GetTranslatedText(`${figure}Caption`)}</p>
                  )}
                </div>
              </SwiperSlide>
            ))
          : gallerySlides("screenshotsHeader", screenshots)}
        {gallerySlides("earlyDesignsHeader", getEarlyDesigns(slug))}

        {links.length > 0 && (
          <SwiperSlide>
            <div className="flex flex-col items-center">
              {heading("linksHeader")}
              <div className="flex flex-col gap-3">
                {links.map(({ href, icon, label }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex max-w-[88vw] items-center gap-3 rounded-lg border-2 border-(--accent) px-5 py-3 text-white
                               hover:bg-(--accent)/30 transition-colors"
                  >
                    <Icon src={icon} />
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </SwiperSlide>
        )}
      </Swiper>
    </div>
  );
};

export default ProjectPage;
