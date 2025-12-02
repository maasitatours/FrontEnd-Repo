import React, { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");

  const handleLogin = async () => {
  try {
    const response = await axios.post("http://localhost:8080/User/login", {
      email: email,
      password: password,
    });

    setMessage(response.data.loginMessage);

    if (response.data.loginMessage.includes("Login Successfully")) {
      setTimeout(() => {
        window.location.href = "http://localhost:5173/";
      }, 1000); // 1 second
    }

  } catch (error) {
    setMessage("Invalid credentials!");
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-[#faf6f2] p-4 font-[Poppins]">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8"
      >
        <h2 className="text-3xl font-bold text-center text-rose-700">Login</h2>
        <p className="text-center text-gray-600 mt-1 text-sm">
          Welcome back! Please login to continue.
        </p>

        <form className="mt-8 space-y-5">
          <div>
            <label className="text-gray-700 text-sm">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="mt-1 w-full p-3 border rounded-lg focus:ring-2 focus:ring-rose-500 focus:outline-none"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="text-gray-700 text-sm">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="mt-1 w-full p-3 border rounded-lg focus:ring-2 focus:ring-rose-500 focus:outline-none"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="button"
            onClick={handleLogin}
            className="w-full py-3 bg-rose-600 text-white rounded-lg font-medium shadow hover:bg-rose-700 transition"
          >
            Login
          </button>
        </form>

        {/* RESULT MESSAGE */}
        {message && (
          <p className="text-center mt-4 text-sm text-green-600">{message}</p>
        )}

        <p className="text-center text-gray-600 text-sm mt-6">
          Don’t have an account?
          <a href="/SignUp" className="px-4 py-2 border border-rose-600 text-rose-600 rounded-lg text-sm">
            Sign Up
          </a>
        </p>
      </motion.div>
    </div>
  );
}
