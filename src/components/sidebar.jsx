import "./sidebar.css"

export default function Sidebar({ isOpen, onClose }) {    
    return(
        <div className={`sidebar ${isOpen ? "open" : "closed"}`}>
            <div className="sidebar-container">
                <ul className="sidebar-list">
                    <div className="sidebar-header">
                        <h1>Menu</h1>
                        <button className="close-btn" onClick={onClose}>✕</button>
                    </div>
                    <li><a className="sidebar-list-item">Home</a></li>
                    <li><a className="sidebar-list-item">Your Dashboard</a></li>
                    <li><a className="sidebar-list-item">Community</a></li>                           
                </ul>
            </div>
        </div>
    );
}