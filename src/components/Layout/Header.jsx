//Header.jsx

import { CiMenuBurger } from "react-icons/ci";
import { VscColorMode } from "react-icons/vsc";
import { MdLanguage } from "react-icons/md";


import { useDarkMode } from "./DarkModeContext";
import { useLanguage } from "../../store/LanguageContext";

const Header = ({ toogleSidebar }) => {

    const { toggleDarkMode } = useDarkMode();
    const { toggleLanguage, language } = useLanguage();
        

    
    return (
        <header className="
            bg-primary-light
            dark:bg-primary-dark
            h-[40px]
            w-full
            flex
            items-center
            justify-between
            px-4
            shadow-md
            text-white
            "
        >       <button className="
                    cursor-pointer
                    transition-all
                    duration-200
                    hover:scale-110
                    active:scale-90
                    "   
                    onClick={toogleSidebar}
                    tabIndex="0"
                    >
                        <CiMenuBurger/>
                </button>
                <nav className="
                    flex
                    flex-row
                    w-[100px]
                    h-[30px]
                    justify-around
                    items-center
                    "
                    aria-label="Header Navigation"
                >
                    <button className="
                        cursor-pointer
                        transition-all
                        duration-200
                        hover:scale-110
                        active:scale-90
                        flex
                        items-center
                        gap-1.5
                        " 
                        onClick={toggleLanguage}
                        >
                        <MdLanguage />
                        <span className="text-sm">{language}</span>
                        
                    </button>
                    
                    <button className="
                        cursor-pointer
                        transition-all
                        duration-200
                        hover:scale-110
                        active:scale-90
                        " 
                        onClick={toggleDarkMode}
                        >
                        <VscColorMode />
                    </button>
                </nav>
                

        </header>
    )
}

export default Header