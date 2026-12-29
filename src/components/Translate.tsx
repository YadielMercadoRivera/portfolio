import React, { type JSX } from "react";
import Translation from "./Translation.json";
import { useLanguage } from "./LanguageContext";
export type LanguageTranslations = {
    [key: string]: string;
}

    export function useTranslation() {
        const { lang } = useLanguage();
        const languageTranslations: LanguageTranslations =
        (Translation as Record<string, LanguageTranslations>)[lang];
    
        /**
         * The file languages.json contains keys of languages which contained text in their corresponding language.
         * @param key The key of the translated text.
         * @param params In the language.json file the translated text can accept text surrounded by '<>' to replace with a dynamic value
         * (Can be strings, number, booleans, or JSX.Elements).
         * @returns The translated string.
         */
        function GetTranslatedText(key: string, params?: { [key: string]: string|number|boolean }): string {
            let translation = languageTranslations[key] || 'null'; // The corresponding translated text or 'Text not found' if the key is incorrect or missing in the JSON
            if (params) {
                Object.keys(params).forEach(paramKey => {
                    const regex = new RegExp(`<${paramKey}>`, 'g'); // Create a regex for the placeholder
                    translation = translation.replace(regex, params[paramKey].toString()); // Replace with the value
                });
            }
            return translation;
        }

        /**
         * Similar to GetTranslatedText() except that instead of returning a string returns a JSX element 
         * with a paragraph element containing span elements.
         * @param key The key of the translated text.
         * @param className The optimal CSS tailwind styling.
         * @param params In the language.json file the translated text can accept text surrounded by '<>' to replace with a dynamic value
         * (Can be strings, number, booleans, or JSX.Elements).
         * @returns An HTML paragraph element containing HTML span elements.
         */
        function GetTranslatedParagraph(key: string, className: string, params?: { [key: string]: string|number|boolean|JSX.Element }): JSX.Element {
            const nodes: React.ReactNode[] = []
            const nodeParams: string[] = []

            let translation = languageTranslations[key] || 'null';

            if (params) {
                Object.keys(params).forEach(paramKey => {
                    const regex = new RegExp(`<${paramKey}>`, 'g');
                    if (React.isValidElement(params[paramKey])) {
                        nodes.push(params[paramKey]); // Add the react nodes to the array
                        nodeParams.push(`<${paramKey}>`); // Add the regex of the param key
                    } else {
                        translation = translation.replace(regex, params[paramKey].toString());
                    }
                });
                const regex = new RegExp("(<[^>]+>|[^<]+)", "g");
                if (nodes.length > 0) { // If there are JSX elements in the params
                    const resultArray = translation.match(regex)?.map(str => str).filter(str => str) as string[]; // Cut the paragraph in pieces between the <paramKeys>
                    return (
                        <p className={className}>
                            {resultArray.map((splitLine, index) => (
                                <span key={`paragraphLine_${index}`}>
                                    {nodeParams.includes(splitLine) ? nodes[nodeParams.indexOf(splitLine)] : splitLine.split('\n').map((line, indexLine2) => (
                                        <span key={`splitLine_${index}_${indexLine2}`}>
                                            {line}
                                            {indexLine2 < splitLine.split('\n').length - 1 && <br />}
                                        </span>
                                    ))}
                                </span>
                            ))}
                        </p>
                    );
                }
            }
            return ( // No JSX node was detected therefore we just paragraph the text
                <p className={className}>
                    {translation.split('\n').map((line, index) => (
                        <span key={index} className="block mb-1 last:mb-0">
                            {line}
                        </span>
                    ))}
                </p>
            )
        }

    return { GetTranslatedText, GetTranslatedParagraph };
}