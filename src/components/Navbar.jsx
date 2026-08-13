import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/navbar.css";

function Navbar() {
    const navigate = useNavigate();
    const [user, setUser] = useState(
        JSON.parse(localStorage.getItem("user"))
    );

    const handleLogout = () => {
        localStorage.removeItem("user");
        setUser(null);
        navigate("/login");
    };

    return (
        <nav className="navbar">

            <div className="logo">
                Swift AI
            </div>

            <div className="nav-links">

                <Link to="/">Home</Link>

                <Link to="/about">About</Link>

                <Link to="/services">Services</Link>

                <Link to="/chatbot">Chatbot</Link>

                <Link to="/contact">Contact</Link>

                {!user && (
                    <Link to="/login">Login</Link>
                )}

            </div>

            {user ? (
                <button
                    className="nav-btn"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            ) : (
                <Link to="/register" className="nav-btn">
                    Get Started
                </Link>
            )}

        </nav>
    );
}

export default Navbar;