import { useTranslation } from "./Translate";

const Portfolio = () => {
  const { GetTranslatedText, GetTranslatedParagraph } = useTranslation();

  return (
    <div className="flex flex-col items-center font-text">
      <span className="text-4xl font-title bg-clip-text text-transparent bg-gradient-to-b from-[#0de0b3] to-[#0de0b3]">
        {GetTranslatedText("titlePORTFOLIO")}
      </span>
      <span className="text-sm md:text-lg">
        {GetTranslatedText("summaryPORTFOLIO")}
      </span>

      {GetTranslatedParagraph(
        "detailsPORTFOLIO",
        "whitespace-pre-line text-left max-w-xl leading-relaxed text-white mt-4"
      )}

      
        <a 
        href={GetTranslatedText("portfolioRepo")}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 px-5 py-2 rounded-lg border border-[#0de0b3] text-[#0de0b3]
                   hover:bg-[#0de0b3] hover:text-black transition-colors"
        >
            
        {GetTranslatedText("sourceCode")}
      </a>
    </div>
  );
};

export default Portfolio;