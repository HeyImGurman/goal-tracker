import "./navbar.css"

export default function Navbar() {
    return(
        <>
            <div className="navbar">
            <ul className="navbar-list">
                <li className="navbar-link"><a>Home</a></li>
                <li className="navbar-link"><a>Tasks</a></li>
                <li className="navbar-link"><a>Settings</a></li>
            </ul>
            <a className="navbar-button">Sign-in</a>
            </div>
        </>
    );
}