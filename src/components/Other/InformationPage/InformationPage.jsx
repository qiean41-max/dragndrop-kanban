// InformationPage.jsx

import { useLanguage } from "../../../store/LanguageContext";

const InformationPage = () => {
    const { language } = useLanguage();
    const t = translations[language];

    return (
        <div
            className="
                p-5
                bg-pages-light
                text-gray-900
                dark:bg-pages-dark
                dark:text-gray-400
            "
        >
            <h1 className="text-2xl font-bold mb-4">{t.title}</h1>
            <section>
                <h2 className="text-xl font-semibold mb-2">{t.subheading}</h2>
                <p className="mb-4">{t.intro}</p>
                <p className="mb-4">{t.content}</p>
                <p>{t.feedback}</p>
            </section>
        </div>
    );
};

export default InformationPage;

const translations = {
    de: {
        title: "Über diese Seite",
        subheading: "Ein persönliches Projekt",
        intro: "Hallo,\n\nmein Name ist René und ich arbeite als Data Scientist. Während ich mich zunächst auf Backend-Arbeiten spezialisiert habe, bin ich mittlerweile auch im Frontend-Bereich aktiv.",
        content: "Diese Seite habe ich erstellt, um meine Fähigkeiten im Frontend weiter auszubauen. Die Web-App bietet ein einfaches Kanban-Board, das dir hilft, deine Aufgaben direkt im Browser zu organisieren. Ich hoffe, dass dir das Tool gefällt und es dich bei deiner Arbeit unterstützt.",
        feedback: "Dein Feedback ist willkommen – ich freue mich, wenn du dich im GitHub-Repository beteiligst!.\n\nViel Spaß mit der Web-App!",
    },
    en: {
        title: "About This Page",
        subheading: "A Personal Project",
        intro: "Hello,\n\nMy name is René, and I work as a Data Scientist. Initially, I focused on backend development, but I am now also active in the frontend field.",
        content: "I created this page to expand my frontend skills. The web app offers a simple Kanban board to help you organize your tasks directly in the browser. I hope you enjoy the tool and that it supports you in your work.",
        feedback: "Your feedback is welcome – I’d love for you to contribute to the GitHub repository!.\n\nEnjoy the web app!",
    },
};
