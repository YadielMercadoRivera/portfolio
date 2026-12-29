import { useTranslation } from "./Translate";
import Icon from "./Icon";
import { CONTACTS } from "./contactLinks";

const Contacts = () => {
  const { GetTranslatedText } = useTranslation();

  return (
    <div className="flex flex-col items-center gap-4 font-text text-white">
      <span className="font-title text-5xl mb-4">{GetTranslatedText("contactsHeader")}</span>

      <div className="flex flex-col gap-3">
        {CONTACTS.map((c) => (
          <a
            key={c.labelKey}
            href={c.href}
            target={c.href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="w-48 flex items-center gap-3 px-5 py-2 rounded-lg border border-gray-600
                       hover:border-[#0de0b3] hover:text-[#0de0b3] transition-colors"
          >
            <Icon src={c.icon} />
            {GetTranslatedText(c.labelKey)}
          </a>
        ))}
      </div>
    </div>
  );
};

export default Contacts;