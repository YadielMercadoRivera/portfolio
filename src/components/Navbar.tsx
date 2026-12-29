import { useState } from "react";
import menuIcon from "../assets/icons/menu.svg";
import arrowDownIcon from "../assets/icons/arrow_drop_down.svg";
import Icon from "./Icon";
import { useTranslation } from "./Translate";
import { useLanguage } from "./LanguageContext";
import { PROJECTS } from "./projects";
import { SLIDE } from "./slides";

type NavbarProps = { goToSlide: (index: number) => void };

const Navbar = ({ goToSlide }: NavbarProps) => {
  const { GetTranslatedText } = useTranslation();
  const { setLang } = useLanguage();
  const [openMenu, setOpenMenu] = useState<"lang" | "projects" | null>(null);

  const goTo = (index: number) => {
    goToSlide(index);
    setOpenMenu(null);
  };

  const chooseLanguage = (next: "en" | "es") => {
    setLang(next);
    setOpenMenu(null);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-around
                    bg-black/80 backdrop-blur border-b border-gray-800 px-4 py-3 font-text">

      {/* Menu icon → languages, Home → first slide */}
      <div className="relative flex items-center gap-2 text-white">
        <button
          onClick={() => setOpenMenu(openMenu === "lang" ? null : "lang")}
          className="cursor-pointer hover:opacity-70"
          aria-label={GetTranslatedText("languageMenu")}
          aria-expanded={openMenu === "lang"}
        >
          <Icon src={menuIcon} />
        </button>
        <button onClick={() => goTo(SLIDE.INTRO)} className="cursor-pointer hover:text-[#0de0b3]">
          {GetTranslatedText("home")}
        </button>
        {openMenu === "lang" && (
          <div className="absolute left-0 top-full mt-2 flex flex-col rounded-lg bg-[#161616] border border-gray-800 overflow-hidden">
            <button onClick={() => chooseLanguage("en")} className="px-4 py-2 text-left hover:bg-[#222]">
              {GetTranslatedText("english")}
            </button>
            <button onClick={() => chooseLanguage("es")} className="px-4 py-2 text-left hover:bg-[#222]">
              {GetTranslatedText("spanish")}
            </button>
          </div>
        )}
      </div>

      {/* Projects dropdown */}
      <div className="relative text-white">
        <button
          onClick={() => setOpenMenu(openMenu === "projects" ? null : "projects")}
          className="flex items-center font-bold cursor-pointer hover:text-[#0de0b3]"
          aria-expanded={openMenu === "projects"}
        >
          {GetTranslatedText("projects")}
          <Icon src={arrowDownIcon} />
        </button>
        {openMenu === "projects" && (
          <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 flex flex-col rounded-lg bg-[#161616] border border-gray-800 overflow-hidden whitespace-nowrap">
            {PROJECTS.map((p, i) => (
              <button
                key={p.id}
                onClick={() => goTo(SLIDE.FIRST_PROJECT + i)}
                className="px-4 py-2 text-left hover:bg-[#222]"
              >
                {GetTranslatedText(`title${p.id}`)}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Contacts */}
      <button onClick={() => goTo(SLIDE.CONTACTS)} className="text-white cursor-pointer hover:text-[#0de0b3]">
        {GetTranslatedText("contacts")}
      </button>
    </nav>
  );
};

export default Navbar;
