import { useTranslation } from "./Translate";


const AboutMe = () => {
  const { GetTranslatedText, GetTranslatedParagraph } = useTranslation();

  return (
        <div className="flex flex-col w-[85vw] md:w-[80vw] items-center font-text justify-center h-full">
            <span className="text-3xl md:text-5xl font-title bg-clip-text text-transparent bg-gradient-to-b from-[#ffffff] from-0%  to-[#ffffff] to-100%">{GetTranslatedText("aboutHeader")}</span>
            {GetTranslatedParagraph("about", "whitespace-pre-line text-left max-w-xl text-sm leading-snug sm:text-lg sm:leading-relaxed text-white")}

        </div>
  );
};

export default AboutMe;