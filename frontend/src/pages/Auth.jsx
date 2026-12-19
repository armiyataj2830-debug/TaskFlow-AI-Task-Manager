
import React, { useState } from "react";
import API from "../services/api";
import "./Auth.css";
import { useNavigate } from "react-router-dom";
function Auth() {
    const [isLogin, setIsLogin] = useState(true);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
        const endpoint = isLogin
            ? "/auth/login"
            : "/auth/register";

        const response = await API.post(endpoint, formData);

        if (response.data.token) {
            localStorage.setItem("token", response.data.token);

            if (isLogin) {
                navigate("/dashboard");
                return;
            }
        }

        setMessage(response.data.message || "Success!");

    } catch (error) {
        setMessage(
            error.response?.data?.message || "Something went wrong"
        );
    }
};


    return (
        <div className="auth-container">
            <div className="auth-card">

                <h1>TaskFlow AI</h1>

                <p>Manage your tasks smarter with AI</p>

                <h2>{isLogin ? "Welcome Back!" : "Create Account"}</h2>

                <form onSubmit={handleSubmit}>

                    {!isLogin && (
                        <input
                            type="text"
                            name="name"
                            placeholder="Full Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    )}

                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">
                        {isLogin ? "Login" : "Register"}
                    </button>

                </form>

                {message && <p>{message}</p>}

                <p>
                    {isLogin
                        ? "Don't have an account?"
                        : "Already have an account?"}

                    <button
                        className="toggle-btn"
                        onClick={() => {
                            setIsLogin(!isLogin);
                            setMessage("");
                        }}
                    >
                        {isLogin ? "Register" : "Login"}
                    </button>
                </p>

            </div>
        </div>
    );
}

export default Auth;
