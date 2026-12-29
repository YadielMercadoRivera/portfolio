import { useTranslation } from "./Translate";

const Intro = () => {
  const { GetTranslatedText, GetTranslatedParagraph } = useTranslation();

  return (
    <div className="flex flex-col items-center">
      <h1 className="text-4xl font-bold text-white">{GetTranslatedText("greetings")}</h1>
      {GetTranslatedParagraph("intro", "whitespace-pre-line text-center text-lg mt-2 text-white", {
        fn: "Yadiel",
        ln1: "Mercado",
        ln2: "Rivera",
        pn: <span className="text-2xl font-bold">Papas</span>,
      })}
    </div>
  );
};

export default Intro;