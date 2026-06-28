import "./header.css"
import { GiArcheryTarget } from "react-icons/gi";
import { CiMenuBurger } from "react-icons/ci";
import { useState } from "react";
import Sidebar from "./sidebar";

export default function Header() {

    const [isOpen, setisOpen] = useState(false);
    
    function toggleSidebar() {
            setisOpen(!isOpen); 
    }

    return(
        <>
        <Sidebar isOpen = {isOpen} onClose = {() => setisOpen(false)} />
        <div className="header">
        <p className="top-text">Goal Tracker</p>
        <GiArcheryTarget size={25}/>
        <button className="round" onClick={toggleSidebar}><CiMenuBurger size={25} className="menu-icon"/></button>
        </div>
        </>
    );
}