//CBanner.jsx
import { useState } from "react";
import CookieConsent, { Cookies } from "react-cookie-consent";

import { useLanguage } from "../../../store/LanguageContext";

const CBanner = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const [userConsent, setUserConsent] = useState(Cookies.get("userConsent") || null);

  const handleAccept = () => {
    Cookies.set("userConsent", "accepted", { expires: 365 });
    setUserConsent("accepted");
    // console.log("Cookies akzeptiert");
  };

  const handleDecline = () => {
    Cookies.set("userConsent", "declined", { expires: 365 });
    console.log("Cookies abgelehnt");
    Cookies.remove("_ga"); // Beispiel: Google Analytics Cookie entfernen
    // setUserConsent("declined");
  };


  return (
    <CookieConsent
      location="bottom"
      buttonText={t.buttonText}
      declineButtonText={t.declineButtonText}
      enableDeclineButton
      cookieName="userConsent"
      style={{ background: "#2B373B", color: "#fff" }}
      buttonStyle={{
        background: "#4CAF50",
        color: "#fff",
        fontSize: "13px",
        borderRadius: "5px",
        padding: "10px 15px",
      }}
      declineButtonStyle={{
        background: "#D32F2F",
        color: "#fff",
        fontSize: "13px",
        borderRadius: "5px",
        padding: "10px 15px",
      }}
      onAccept={handleAccept}
      onDecline={handleDecline}
    >
      {t.description}{" "}
      <a href="/data-protection" style={{ color: "#4CAF50" }}>
        {t.linkText}
      </a>
    </CookieConsent>
  );
};

export default CBanner;


const translations = {
  de: {
    buttonText: "Akzeptieren",
    declineButtonText: "Ablehnen",
    description: "Diese Website verwendet Cookies, um Ihre Benutzererfahrung zu verbessern.",
    linkText: "Mehr erfahren"
  },
  en: {
    buttonText: "Accept",
    declineButtonText: "Decline",
    description: "This website uses cookies to improve your user experience.",
    linkText: "Read more"
  }
}