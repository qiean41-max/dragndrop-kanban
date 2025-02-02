// Disclaimer.jsx

import { useLanguage } from "../../../store/LanguageContext";

const Disclaimer = () => {
    const { language } = useLanguage();
    const t = translations[language];
    return (
        <article
            className="
                p-5
                bg-gray-100
                text-gray-900
                dark:bg-pages-dark
                dark:text-gray-400
            "
        >
            <header>
                <h1 className="text-2xl font-bold mb-4">{t.title}</h1>
            </header>
            <section className="mb-10">
                <header>
                    <h2 className="text-xl font-semibold mb-4">{t.contentTitle}</h2>
                </header>
                <p className="mb-3">{t.contentText}</p>
            </section>

            <section>
                <header>
                    <h2 className="text-xl font-semibold mb-4">{t.linksTitle}</h2>
                </header>
                <p>{t.linksText}</p>
            </section>
        </article>
    );
};

export default Disclaimer;


const translations = {
    de: {
        title: "Haftungsausschluss",
        contentTitle: "Haftung für Inhalte:",
        contentText:
            "Die Inhalte dieser Website wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte kann ich jedoch keine Gewähr übernehmen.",
        linksTitle: "Haftung für Links:",
        linksText:
            "Diese Website enthält Links zu externen Webseiten Dritter, auf deren Inhalte ich keinen Einfluss habe. Deshalb kann ich für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.",
    },
    en: {
        title: "Disclaimer",
        contentTitle: "Liability for Content:",
        contentText:
            "The contents of this website were created with the utmost care. However, I cannot guarantee the accuracy, completeness, or timeliness of the content.",
        linksTitle: "Liability for Links:",
        linksText:
            "This website contains links to external third-party websites over whose content I have no influence. Therefore, I cannot assume any liability for these external contents. The respective provider or operator of the linked pages is always responsible for their content.",
    },
};
