// Sidebar.jsx

import { PiKanbanFill } from "react-icons/pi";
import { FaInfo } from "react-icons/fa";

import { NavLink } from "react-router-dom";

import { useLanguage } from "../../store/LanguageContext";


const SideBar = ( {sideBarOpen}) => {
    const { language } = useLanguage();

    return (
            <aside className={`
                bg-[#1e88e5]
                dark:bg-secondary-dark
                border-r
                dark:border-gray-700
                h-screen
                flex
                flex-col
                shadow-xl
                transition-all
                duration-300
                
                ${sideBarOpen ? "w-52" : "w-0"}
            `}
                aria-hidden={!sideBarOpen}
                >
                    {/* SideBar Main Content */}
                    <nav className="
                        h-[75%]
                        items-top
                        flex
                        pt-10
                        pb-5
                        overflow-hidden
                        "
                    >
                        {/* Sidebar Navigation */}
                        <ul className="
                            flex
                            flex-col
                            justify-start
                            gap-5
                            "
                        >
                            {/* Simple Kanbanboard Link Symbol */}
                            <li className="
                                group
                                flex
                                flex-col
                                items-center
                                "
                            >
                                <NavLink
                                    to="/"
                                    end
                                >
                                    <PiKanbanFill className="
                                        text-6xl
                                        text-white
                                        dark:text-gray-400
                                        hover:scale-110
                                        hover:text-gray-900
                                        hover:dark:text-rose-600
                                        active:scale-105
                                        " 
                                    />
                                </NavLink>
                                    {/* Tooltip */}
                                    <div className="
                                        bg-gray-100
                                        text-[#1e88e5]
                                        dark:bg-pages-dark
                                        dark:text-gray-400
                                        text-xs
                                        font-medium
                                        w-[250px]
                                        h-[40px]
                                        opacity-0
                                        group-hover:opacity-100
                                        border-l-2
                                        border-gray-100
                                        dark:border-gray-400
                                        mt-2
                                        flex
                                        items-center
                                        justify-center
                                        "
                                    >
                                        Simple Kanbanboard

                                    </div>
                                
                            </li>
                            {/* Info Button */}
                            <li className="
                                group
                                flex
                                flex-col
                                items-center
                                "
                            >
                                 <NavLink
                                    to="/information"
                                >
                                    <FaInfo className="
                                        text-4xl
                                        text-white
                                        dark:text-gray-400
                                        hover:scale-110
                                        hover:text-gray-900
                                        hover:dark:text-rose-600
                                        active:scale-105
                                        " 
                                    />
                                </NavLink>
                                 {/* Tooltip */}
                                 <div className="
                                        bg-gray-100
                                        text-[#1e88e5]
                                        dark:bg-pages-dark
                                        dark:text-gray-400
                                        text-xs
                                        font-medium
                                        w-[250px]
                                        h-[40px]
                                        opacity-0
                                        group-hover:opacity-100
                                        border-l-2
                                        border-gray-100
                                        dark:border-gray-400
                                        mt-2
                                        flex
                                        items-center
                                        justify-center
                                        "
                                    >
                                        Information

                                    </div>

                            </li>
                           
                        </ul>
                        
                    </nav>
                    {/* SideBar Legal information */}
                    <footer className="
                        text-white
                        dark:text-gray-400
                        font-medium
                        text-center
                        p-4
                        border-t
                        dark:border-gray-400
                        flex
                        flex-col
                        flex-shrink-0
                        "
                    >
                        <div className="
                            underline
                            mb-3
                            text-sm
                            "
                            >
                            {language === "de" ? "Rechtliche Hinweise" : "Legal Information"}
                        </div>
                        <ul>
                        <li>  
                            <NavLink
                                to='/legal-notice'
                                className={({ isActive }) => 
                                    isActive ? "underline": undefined
                                }
                            >
                            <div className="
                                text-xs
                                hover:underline cursor-pointer
                                "
                                >
                                    {language === "de" ? "Impressum" : "Legal Notice"}
                            </div>
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                to='/data-protection'
                                className={({ isActive }) => 
                                    isActive ? "underline": undefined
                                }
                            >
                            <div className="
                                text-xs
                                hover:underline cursor-pointer
                                "
                                >
                                    {language === "de" ? "Datenschutzerklärung" : "Privacy Policy"}
                            </div>
                            </NavLink>
                        </li>
                       
                        <li>
                        <NavLink
                            to='/disclaimer'
                            className={({ isActive }) => 
                                isActive ? "underline": undefined
                            }
                        >
                        <div className="
                            text-xs
                            hover:underline cursor-pointer
                            "
                            >
                                {language === "de" ? "Haftungsausschluss" : "Disclaimer"}
                        </div>
                        </NavLink>
                        </li>
                    </ul>
                    </footer>
            </aside>  
    ) 
}


export default SideBar;

