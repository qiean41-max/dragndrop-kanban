// LegalNotice.jsx

import { useEffect } from "react";
import { useLanguage } from "../../../store/LanguageContext";

const LegalNotice = () => {
    const { language } = useLanguage();
    const t = translations[language]; 

    useEffect(() => {
        const metaTag = document.createElement("meta");
        metaTag.name = "robots";
        metaTag.content = "noindex, nofollow";
        document.head.appendChild(metaTag);

        return () => {
            document.head.removeChild(metaTag);
        };
    }, []);

    return (
        <article
            className="
                p-5
                bg-pages-light
                text-gray-900
                dark:bg-pages-dark
                dark:text-gray-400
            "
        >
            <header>
                <h1 className="text-2xl font-bold mb-4">{t.title}</h1>
            </header>
            <section>
                <header>
                <h2 className="text-xl font-semibold mb-2">{t.subheading}</h2>
                </header>
                <p className="mb-4">{t.intro}</p>
                <p className="mb-2"><strong>{t.responsibilityHeading}</strong></p>
                <adress className="whitespace-pre-wrap">{t.address}</adress>
            </section>
        </article>
    );
};


export default LegalNotice;


const translations = {
    de: {
        title: "Impressum",
        subheading: "Angaben gemäß § 5 TMG",
        intro: "Diese Website wird privat betrieben und verfolgt keine kommerziellen oder gewinnorientierten Zwecke.",
        responsibilityHeading: "Verantwortlich für den Inhalt gemäß § 55 Abs. 2 RStV:",
        address: `XXX\nXXX\n1234 Knowwhere\nNoCountry\ndude@anyweb.com`,
    },
    en: {
        title: "Legal Notice",
        subheading: "Information pursuant to § 5 TMG",
        intro: "This website is operated privately and does not pursue any commercial or profit-oriented purposes.",
        responsibilityHeading: "Responsible for the content in accordance with § 55 Abs. 2 RStV:",
        address: `XXX\nXXX\n1234 Knowwhere\nNoCountry\ndude@anyweb.com`,
    },
};