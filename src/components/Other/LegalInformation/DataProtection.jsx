// DataProtection.jsx

import { useState, useEffect } from "react";
import { Cookies } from "react-cookie-consent";

import { useLanguage } from "../../../store/LanguageContext";

const DataProtection = () => {
    const { language } = useLanguage();
    const t = translations[language];

    const [userConsent, setUserConsent] = useState(Cookies.get("userConsent") || null);
    const [notification, setNotification] = useState("");

    useEffect(() => {
        // Füge das noindex-Tag hinzu
        const metaTag = document.createElement("meta");
        metaTag.name = "robots";
        metaTag.content = "noindex, nofollow";
        document.head.appendChild(metaTag);

        return () => {
            document.head.removeChild(metaTag);
        };
    }, []);

    
    useEffect(() => {
        const interval = setInterval(() => {
            const consent = Cookies.get("userConsent");
            setUserConsent(consent || null); // Aktualisieren, falls sich der Wert ändert
        }, 1000); // Intervall alle 1 Sekunde (anpassbar)

        return () => clearInterval(interval); // Intervall aufräumen, wenn die Komponente unmountet
    }, []);

    const handleCookieAccept = () => {
        Cookies.set("userConsent", "accepted", { expires: 365 });
        setUserConsent("accepted");
        setNotification(t.cookiesAcceptedMessage);
        setTimeout(() => setNotification(""), 3000);
        // console.log("Cookies akzeptiert");
      };

    const handleCookieDecline = () => {
          Cookies.set("userConsent", "declined", { expires: 365 });
          setUserConsent("declined");
          Cookies.remove("_ga"); // Beispiel: Google Analytics Cookie entfernen
          setNotification(t.cookiesDeclinedMessage);
          setTimeout(() => setNotification(""), 3000);
          // console.log("Cookies abgelehnt");
    }

    return (
        <article
            className="
                p-5
                bg-gray-100
                h-[96.8%]
                text-gray-900
                dark:bg-pages-dark
                dark:text-gray-400
                overflow-y-auto
                scrollbar-thin
                scrollbar-thumb-gray-300
                scrollbar-track-gray-50
                dark:scrollbar-thumb-gray-600
                dark:scrollbar-track-secondary-dark
            "
        >
            <header>
                <h1 className="text-2xl font-bold mb-4">{t.title}</h1>
            </header>
              {/* Popup-Benachrichtigung */}
              {notification && (
                <div className="fixed top-5 right-5 bg-green-900 text-white p-3 rounded-lg shadow-lg z-50">
                    {notification}
                </div>
            )}

            {/* Verantwortliche Person */}
            <section className="mb-10">
                <header>
                    <h2 className="text-xl font-semibold mb-4">{t.responsible}</h2>
                </header>
                <adress className="whitespace-pre-wrap">{t.address}</adress>
            </section>

            {/* Cookies */}
            <section className="mb-10">
                <header>
                    <h4 className="text-2xl font-bold mb-4">{t.cookiesTitle}</h4>
                </header>
                <p className="mb-5">{t.cookiesDescription}</p>
                <p className="mb-10">{t.cookiesNote}</p>
                {userConsent && (
                    userConsent === 'accepted' ? (
                        <button className=" 
                        bg-red-600
                        dark:bg-primary-dark
                        text-white
                        font-semibold
                        cursor-pointer
                        rounded-lg
                        w-[150px]
                        h-[70px]
                        border-2
                        dark:border-gray-600
                        hover:dark:border-rose-600
                        p-2
                        hover:scale-105
                        active:scale-100
                        "
                        onClick={handleCookieDecline}
                    > {t.cookiesDeclice}
                    </button>
                ): (
                    <button
                        className=" 
                        bg-green-600
                        dark:bg-secondary-dark
                        text-white
                        font-semibold
                        cursor-pointer
                        rounded-lg
                        w-[150px]
                        h-[70px]
                        border-2
                        dark:border-gray-600
                        hover:dark:border-green-800
                        p-2
                        hover:scale-105
                        active:scale-100
                        "
                        onClick={handleCookieAccept}
                  >
                    {t.cookiesAccept}
                  </button>
                )
                )}
               
            </section>

              {/* Local storage */}
              <section className="mb-10">
                <header>
                    <h4 className="text-2xl font-bold mb-4">{t.localStorageTitle}</h4>
                </header>
                <p className="mb-5">{t.localStorageDescription}</p>
                <p className="mb-10">{t.cookiesNote}</p>
            </section>

            {/* Google Analytics */}
            <section>
                <header>
                    <h4 className="text-2xl font-bold mb-4">{t.analyticsTitle}</h4>
                </header>
                <p className="mb-5">{t.analyticsDescription}</p>
                <p className="mb-5">{t.analyticsAnonymization}</p>
                <p>
                    {t.analyticsOptOut}{" "}
                    <a
                        href={t.optOutLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-500 underline"
                    >
                        {language === "de" ? "Link zum Addon" : "Link to add-on"}
                    </a>
                </p>
            </section>
        </article>
    )
};

export default DataProtection;

const translations = {
    de: {
        title: "Datenschutzerklärung",
        responsible: "Verantwortlich für die Datenverarbeitung:",
        address: `XXX\nXXX\n1234 Knowwhere\nNoCountry\ndude@anyweb.com`,
        cookiesTitle: "Cookies",
        cookiesDescription:
            "Diese Website verwendet Cookies. Cookies sind kleine Textdateien, die auf deinem Endgerät gespeichert werden und die eine Analyse der Benutzung der Website ermöglichen. Einige Cookies sind technisch notwendig, während andere Cookies (z. B. Analyse-Cookies) nur mit deiner Zustimmung verwendet werden.",
        cookiesNote: "Du kannst deine Cookie-Einstellungen jederzeit ändern oder widerrufen, indem du auf den Cookie-Banner klickst.",
        cookiesDeclice: "Zustimmung widerrufen",
        cookiesAccept: "Cookies akzeptieren",
        cookiesAcceptedMessage: "Cookies wurden erfolgreich akzeptiert!",
        cookiesDeclinedMessage: "Cookies wurden erfolgreich abgelehnt!",
        analyticsTitle: "Google Analytics",
        analyticsDescription:
            "Diese Website verwendet Google Analytics, einen Webanalysedienst der Google Ireland Limited („Google“). Google Analytics verwendet Cookies, die eine Analyse der Benutzung der Website ermöglichen. Die durch die Cookies erzeugten Informationen über die Benutzung dieser Website (einschließlich der gekürzten IP-Adresse) werden an einen Server von Google übertragen und dort gespeichert.",
        analyticsAnonymization:
            "Die IP-Anonymisierung ist auf dieser Website aktiviert, sodass deine IP-Adresse vor der Übermittlung gekürzt wird. Google verarbeitet diese Daten in unserem Auftrag, um die Nutzung der Website auszuwerten, Berichte über die Website-Aktivitäten zu erstellen und weitere mit der Website-Nutzung verbundene Dienstleistungen anzubieten.",
        analyticsOptOut:
            "Du kannst die Erfassung deiner Daten durch Google Analytics verhindern, indem du dieses Browser-Add-on installierst -",
        optOutLink: "https://tools.google.com/dlpage/gaoptout",
        localStorageTitle: "Local storage",
        localStorageDescription: "Alle Tasks, die im Kanban-Board erstellt werden, sowie die zugehörigen Container, werden im Local Storage deines Browsers gespeichert.",
        localStorageNote: "Du kannst die erstellten Tasks und Container jederzeit eigenständig über die Einstellungen deines Browsers löschen."
    },
    en: {
        title: "Privacy Policy",
        responsible: "Responsible for Data Processing:",
        address: `XXX\nXXX\n1234 Knowwhere\nNoCountry\ndude@anyweb.com`,
        cookiesTitle: "Cookies",
        cookiesDescription:
            "This website uses cookies. Cookies are small text files stored on your device that enable an analysis of website usage. Some cookies are technically necessary, while others (e.g., analytics cookies) are only used with your consent.",
        cookiesNote: "You can change or withdraw your cookie settings at any time by clicking on the cookie banner.",
        cookiesDeclice: "Revoke Cookies",
        cookiesAccept: "Accept Cookies",
        cookiesAcceptedMessage: "Cookies were successfully accepted!",
        cookiesDeclinedMessage: "Cookies were successfully declined!",
        analyticsTitle: "Google Analytics",
        analyticsDescription:
            "This website uses Google Analytics, a web analytics service provided by Google Ireland Limited (“Google”). Google Analytics uses cookies to analyze website usage. The information generated by these cookies about your use of this website (including the truncated IP address) is transmitted to a Google server and stored there.",
        analyticsAnonymization:
            "IP anonymization is activated on this website, so your IP address is truncated before transmission. Google processes this data on our behalf to evaluate website usage, create reports on website activities, and provide other services related to website usage.",
        analyticsOptOut:
            "You can prevent your data from being collected by Google Analytics by installing this browser add-on -",
        optOutLink: "https://tools.google.com/dlpage/gaoptout",
        localStorageTitle: "Local storage",
        localStorageDescription: "All tasks created on the Kanban board, along with their associated containers, are stored in your browser's local storage.",
        localStorageNote: "You can delete the created tasks and containers at any time directly through your browser settings."
    },
};

