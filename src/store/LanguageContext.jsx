// LanguageContext.jsx

import {createContext, useState, useContext} from 'react';

export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [language, setLanguange] = useState("en");
    // console.log('language', language);

    const toggleLanguage = () => {
        setLanguange((prevLang) => (prevLang === "en" ? "de": "en"));
    }

    return (
        <LanguageContext.Provider value={{language, toggleLanguage}}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);