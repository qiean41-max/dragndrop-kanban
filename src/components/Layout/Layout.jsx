// Layout.jsx
import { useState } from "react";

import Header from "./Header";
import SideBar from "./Sidebar";


const Layout = ({children}) => {
        const [sideBarOpen, setSideBarOpen] = useState(false);

        const toogleSidebar = () => {
                setSideBarOpen((prev) => !prev)
        }
        
        return (
        <div className="
                flex
                flex-col
                h-screen
                overflow-hidden
                "
         >       
                {/* Header */}
                <header>
                <Header toogleSidebar={toogleSidebar}/>
                </header>

                {/* Content and Sidebar */}
                <div className="
                flex
                flex-row
                flex-1
                overflow-hidden
                "
                >      
                        {/* Siebar */}
                        <aside aria-hidden={!sideBarOpen}>
                        <SideBar sideBarOpen={sideBarOpen}/>
                        </aside>

                
                        {/* Content */}
                        <main className="
                        bg-pages-light
                        dark:bg-pages-dark
                        text-black
                        dark:text-white
                        flex-1
                        "
                        > 
                        {children}
                        </main>
                  
                </div>
        </div>
      

        );
}
    
export default Layout;