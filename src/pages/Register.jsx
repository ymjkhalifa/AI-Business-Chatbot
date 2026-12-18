import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/register.css";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Register() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "",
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
            const response = await fetch(`${API_URL}/api/register`, {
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

            setMessage("Account created successfully!");

setFormData({
    name: "",
    email: "",
    password: ""
});

setTimeout(() => {
    navigate("/login");
}, 800);

        } catch (error) {
            console.error("Registration error:", error);
            setError(true);
            setMessage("Unable to connect to the server.");
        }
    };

    return (
        <div className="register-page">
            <div className="register-card">

                <div className="register-header">
                    <h1>Create Account</h1>
                    <p>Join Swift Properties and find your next property.</p>
                </div>

                <form onSubmit={handleSubmit} className="register-form">

                    <div className="form-group">
                        <label htmlFor="name">Full Name</label>
                        <input
                            id="name"
                            type="text"
                            name="name"
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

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
                            placeholder="Create a password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button type="submit" className="register-button">
                        Create Account
                    </button>

                </form>

                {message && (
                    <p className={`register-message ${error ? "error" : "success"}`}>
                        {message}
                    </p>
                )}

            </div>
        </div>
    );
}

export default Register;