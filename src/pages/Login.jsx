import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const generateToken = () =>
    Math.random().toString(36).substring(2) + Date.now();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (u) => u.email === email && u.password === password,
    );

    if (!user) {
      alert("Invalid email or password");
      return;
    }

    const token = generateToken();
    localStorage.setItem("authToken", token);
    localStorage.setItem("authUser", JSON.stringify(user));
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-blue-600">Welcome Back</h1>
          <p className="text-sm text-gray-500">Login to manage your expenses</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email Address"
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
          >
            Login
          </button>
        </form>

        {/* Signup Redirect */}
        <p className="text-sm text-center text-gray-500 mt-5">
          Don’t have an account?{" "}
          <Link to="/register" className="text-blue-600 font-medium">
            Create one
          </Link>
        </p>
      </div>

      {/* Input styles */}
      <style>
        {`
          .input {
            width: 100%;
            padding: 12px;
            border-radius: 0.75rem;
            border: 1px solid #e5e7eb;
            outline: none;
          }
          .input:focus {
            border-color: #2563eb;
            box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.15);
          }
        `}
      </style>
    </div>
  );
};

export default Login;
