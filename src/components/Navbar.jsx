import { Link, useLocation, useNavigate } from "react-router-dom";

function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();

    // Get logged-in user
    const storedUser = localStorage.getItem("rescueSupplyUser");

    let user = null;

    try {
        user = storedUser ? JSON.parse(storedUser) : null;
    } catch {
        localStorage.removeItem("rescueSupplyUser");
    }

   
    // Logout function
    const handleLogout = () => {
        localStorage.removeItem("rescueSupplyUser");
        localStorage.removeItem("isLoggedIn");

        navigate("/");
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">

                {/* Logo */}
                <Link to="/" className="logo">
                    <div className="logo-circle">
                        🍴
                    </div>

                    <div className="logo-name">
                        <span>Rescue</span>
                        <strong>Supply</strong>
                    </div>
                </Link>

                {/* Navigation */}
                <div className="nav-links">

                    {/* Public Links */}

                    <Link
                        to="/"
                        className={`nav-item ${
                            location.pathname === "/" ? "active" : ""
                        }`}
                    >
                        Home
                    </Link>

                    <Link
                        to="/restaurants"
                        className={`nav-item ${
                            location.pathname === "/restaurants" ? "active" : ""
                        }`}
                    >
                        🍽️ Donations
                    </Link>

                    <Link
                        to="/contact"
                        className="contact-link"
                    >
                        Contact
                    </Link>


                    {/* Donor Links */}

                    {/* Restaurant Links */}

                    {user?.role === "donor" && (
                        <Link
                            to="/add-donation"
                            className="donate-link"
                        >
                            <span>＋</span>
                            Donate Food
                        </Link>
                    )}


                    <Link
    to="/favorites"
    className={`nav-item ${location.pathname === "/favorites" ? "active" : ""}`}
>
    ❤️ Favourites
</Link>


                    {/* NGO Links */}

                    {user?.role === "ngo" && (
                        <Link
                            to="/ngo-dashboard"
                            className={`nav-item ${
                                location.pathname === "/ngo-dashboard"
                                    ? "active"
                                    : ""
                            }`}
                        >
                            🏢 NGO Dashboard
                        </Link>
                    )}


                    

                    {/* Logged Out */}

                    {!user && (
                        <Link
                            to="/login"
                            className={`login-link ${
                                location.pathname === "/login"
                                    ? "login-active"
                                    : ""
                            }`}
                        >
                            👤 Login
                        </Link>
                    )}


                    {/* Logged In */}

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