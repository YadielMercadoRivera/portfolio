import resumeIcon from "../assets/icons/description.svg";
import mailIcon from "../assets/icons/mail.svg";
import githubIcon from "../assets/icons/github.svg";
import linkedinIcon from "../assets/icons/linkedin.svg";
import itchioIcon from "../assets/icons/itchio.svg";

export const CONTACTS = [
    { labelKey: "resume", icon: resumeIcon,   href: "/resume.pdf", display: "Resume"},
    { labelKey: "email", icon: mailIcon,    href: "mailto:yayamercador@gmail.com", display: "yayamercador@gmail.com" },
    { labelKey: "github", icon: githubIcon,   href: "https://github.com/YadielMercadoRivera", display: "YadielMercadoRivera" },
    { labelKey: "linkedin", icon: linkedinIcon, href: "https://www.linkedin.com/in/yadiel-mercado-882141245/", display: "yadiel-mercado" },
    { labelKey: "itchio", icon: itchioIcon,   href: "https://papaspeladas.itch.io/", display: "papaspeladas" },
] as const;