import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();

    const [menuOpen, setMenuOpen] = useState(false);

    const storedUser = localStorage.getItem("rescueSupplyUser");

    let user = null;

    try {
        user = storedUser ? JSON.parse(storedUser) : null;
    } catch {
        localStorage.removeItem("rescueSupplyUser");
    }

    // Close menu whenever the route changes
    useEffect(() => {
        setMenuOpen(false);
    }, [location.pathname]);

    const handleLogout = () => {
        localStorage.removeItem("rescueSupplyUser");
        localStorage.removeItem("isLoggedIn");
        setMenuOpen(false);
        navigate("/");
    };

    const isActive = (path) =>
        location.pathname === path ? "active" : "";

    return (
        <nav className="navbar">
            <div className="navbar-container">

                {/* Logo */}
                <Link to="/" className="logo">
                    <div className="logo-circle">🍴</div>

                    <div className="logo-name">
                        <span>Rescue</span>
                        <strong>Supply</strong>
                    </div>
                </Link>

                {/* Hamburger Button */}
                <button
                    className={`navbar-toggle ${menuOpen ? "open" : ""}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation menu"
                    aria-expanded={menuOpen}
                    aria-controls="navbar-links"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                {/* Navigation Links */}
                <div
                    id="navbar-links"
                    className={`nav-links ${menuOpen ? "show-menu" : ""}`}
                >
                    <Link to="/" className={`nav-item ${isActive("/")}`}>
                        Home
                    </Link>

                    <Link
                        to="/restaurants"
                        className={`nav-item ${isActive("/restaurants")}`}
                    >
                        🍽️ Donations
                    </Link>

                    <Link to="/contact" className="contact-link">
                        Contact
                    </Link>

                    {user?.role === "donor" && (
                        <Link to="/add-donation" className="donate-link">
                            <span>＋</span>
                            Donate Food
                        </Link>
                    )}

                    <Link
                        to="/favorites"
                        className={`nav-item ${isActive("/favorites")}`}
                    >
                        ❤️ Favourites
                    </Link>

                    {user?.role === "ngo" && (
                        <Link
                            to="/ngo-dashboard"
                            className={`nav-item ${isActive("/ngo-dashboard")}`}
                        >
                            🏢 NGO Dashboard
                        </Link>
                    )}

                    {!user && (
                        <Link
                            to="/login"
                            className={`login-link ${
                                isActive("/login") ? "login-active" : ""
                            }`}
                        >
                            👤 Login
                        </Link>
                    )}

                    {user && (
                        <button
                            onClick={handleLogout}
                            className="login-link"
                        >
                            Logout
                        </button>
                    )}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;