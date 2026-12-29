import { useTranslation } from "./Translate";
import { SKILLS } from "./skills";

const TechSkills = () => {
  const { GetTranslatedText } = useTranslation();

  return (
    <div className="flex flex-col items-center font-text gap-4 md:gap-8">
      <h1 className="text-3xl md:text-5xl font-title font-bold text-white">{GetTranslatedText("skills")}</h1>

      <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 md:gap-x-12 md:gap-y-8 max-w-4xl text-white">
        {SKILLS.map(({ key, icons }) => (
          <div key={key} className="flex flex-col items-center gap-2 md:gap-3">
            <h2 className="text-lg md:text-2xl font-bold">{GetTranslatedText(key)}</h2>

            <div className={icons.length < 5 ? "grid grid-cols-3 gap-2 md:gap-3" : "grid grid-cols-5 gap-2 md:gap-3"}>
              {icons.map((icon) =>
                "id" in icon ? (
                  <img
                    key={icon.id}
                    src={`https://skillicons.dev/icons?i=${icon.id}`}
                    alt={icon.name}
                    title={icon.name}
                    className="w-8 h-8 md:w-12 md:h-12 hover:scale-110 transition-transform"
                    loading="lazy"
                  />
                ) : (
                  <div
                    key={icon.name}
                    title={icon.name}
                    className="w-8 h-8 md:w-12 md:h-12 rounded-xl bg-[#242938] flex items-center justify-center
                               hover:scale-110 transition-transform"
                  >
                    <img src={icon.img} alt={icon.name} className="w-5 h-5 md:w-8 md:h-8 object-contain" />
                  </div>
                )
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechSkills;