import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    const [isSignup, setIsSignup] = useState(false);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [role, setRole] = useState("donor");

    const handleSubmit = (e) => {
        e.preventDefault();

        // SIGN UP
        if (isSignup) {

            if (!name || !email || !password || !confirmPassword) {
                alert("Please fill all fields.");
                return;
            }

            if (password !== confirmPassword) {
                alert("Passwords do not match.");
                return;
            }

            const existingUser = localStorage.getItem("rescueSupplyAccount");

            if (existingUser) {
                const user = JSON.parse(existingUser);

                if (user.email === email) {
                    alert("An account with this email already exists.");
                    return;
                }
            }

            const newUser = {
                name,
                email,
                password,
                role
            };

            localStorage.setItem(
                "rescueSupplyAccount",
                JSON.stringify(newUser)
            );

            alert("Account created successfully! Please login.");

            setName("");
            setEmail("");
            setPassword("");
            setConfirmPassword("");
            setRole("donor");
            setIsSignup(false);

            return;
        }

        // LOGIN
        if (!email || !password) {
            alert("Please enter email and password.");
            return;
        }

        const savedUser = localStorage.getItem("rescueSupplyAccount");

        if (!savedUser) {
            alert("No account found. Please Sign Up first.");
            setIsSignup(true);
            return;
        }

        const user = JSON.parse(savedUser);

        if (
            user.email !== email ||
            user.password !== password
        ) {
            alert("Incorrect email or password.");
            return;
        }

        // Store only the logged-in user's session
        const loggedInUser = {
            name: user.name,
            email: user.email,
            role: user.role
        };

        localStorage.setItem(
            "rescueSupplyUser",
            JSON.stringify(loggedInUser)
        );

        alert(`Welcome back, ${user.name}!`);

        // Redirect according to role
        const requestedPath = location.state?.from?.pathname;

if (requestedPath === "/ngo-dashboard" && user.role !== "ngo") {
    alert("You are not authorized to access this page.");
    navigate("/add-donation", { replace: true });
    return;
}

if (requestedPath === "/add-donation" && user.role !== "donor") {
    alert("You are not authorized to access this page.");
    navigate("/ngo-dashboard", { replace: true });
    return;
}

if (requestedPath) {
    navigate(requestedPath, { replace: true });
}
else if (user.role === "donor") {
    navigate("/add-donation");
}
else if (user.role === "ngo") {
    navigate("/ngo-dashboard");
}
    };

    return (
        <div className="login-page">
            <div className="login-card">

                <div className="login-icon"></div>

                <h1>
                    {isSignup ? "Create Account" : "Welcome Back!"}
                </h1>

                <p className="login-subtitle">
                    {isSignup
                        ? "Join RescueSupply and help reduce food waste"
                        : "Login to your RescueSupply account"}
                </p>

                <form onSubmit={handleSubmit}>

                    {isSignup && (
                        <>
                            <label>Full Name</label>

                            <input
                                type="text"
                                placeholder="Enter your full name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />

                            <label>I want to register as</label>

                            <select
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                            >
                                <option value="donor">Food Donor</option>
                                <option value="ngo">NGO</option>
                            </select>
                        </>
                    )}

                    <label>Email</label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        placeholder={
                            isSignup
                                ? "Create a password"
                                : "Enter your password"
                        }
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    {isSignup && (
                        <>
                            <label>Confirm Password</label>

                            <input
                                type="password"
                                placeholder="Confirm your password"
                                value={confirmPassword}
                                onChange={(e) =>
                                    setConfirmPassword(e.target.value)
                                }
                            />
                        </>
                    )}

                    {!isSignup && (
                        <div className="login-options">
                            <label className="remember">
                                <input type="checkbox" />
                                Remember me
                            </label>

                            <a href="#">Forgot Password?</a>
                        </div>
                    )}

                    <button type="submit" className="login-btn">
                        {isSignup ? "Create Account" : "Login"}
                    </button>

                </form>

                <div className="account-switch">
                    {isSignup ? (
                        <>
                            <span>Already have an account?</span>

                            <button
                                type="button"
                                onClick={() => setIsSignup(false)}
                            >
                                Login
                            </button>
                        </>
                    ) : (
                        <>
                            <span>Don't have an account?</span>

                            <button
                                type="button"
                                onClick={() => setIsSignup(true)}
                            >
                                Sign Up
                            </button>
                        </>
                    )}
                </div>

                <Link to="/" className="back-home">
                    ← Back to Home
                </Link>

            </div>
        </div>
    );
}

export default Login;