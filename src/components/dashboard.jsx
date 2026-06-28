import { CiMenuKebab } from "react-icons/ci";
import { GiArcheryTarget } from "react-icons/gi";
import "./dashboard.css"

export default function Dashboard() {
    return(
        <>
        <div className="header">
        <p className="top-text">Goal Tracker</p>
        <GiArcheryTarget size={25}/>
        <CiMenuKebab size={25} className="menu-icon"/>
        
        </div>

        <div className="welcome-container">
             
        </div>




    <footer className="footer-container">

    <div className="footer-links">
        <a href="#">Learn More</a>
        <a href="#">Privacy Policy</a>
        <a href="#">About</a>
        <a href="#">Terms</a>
        <a href="#">Contact</a>
        <a href="#">Credits</a>
    </div>

    <div className="copyright-text">
        © 2026 Gurmanpreet Singh <br />
        Made for educational purposes
    </div>

    </footer> 
        </>
    );
}
