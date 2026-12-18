import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/login.css";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Login() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError(false);

        try {
            const response = await fetch(`${API_URL}/api/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (!response.ok) {
                setError(true);
                setMessage(data.message);
                return;
            }

            localStorage.setItem("user", JSON.stringify(data.user));

setMessage("Login successful!");
console.log("LOGIN USER:", data.user);

setTimeout(() => {
    if (data.user.role === "admin") {
        navigate("/admin");
    } else {
        navigate("/chatbot");
    }
}, 800);

        } catch (error) {
            console.error("Login error:", error);
            setError(true);
            setMessage("Unable to connect to the server.");
        }
    };

    return (
        <div className="login-page">
            <div className="login-card">

                <div className="login-header">
                    <h1>Welcome Back</h1>
                    <p>Login to your Swift Properties account.</p>
                </div>

                <form onSubmit={handleSubmit} className="login-form">

                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>

                        <input
                            id="email"
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>

                        <input
                            id="password"
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button type="submit" className="login-button">
                        Login
                    </button>

                </form>

                {message && (
                    <p className={`login-message ${error ? "error" : "success"}`}>
                        {message}
                    </p>
                )}

            </div>
        </div>
    );
}

export default Login;