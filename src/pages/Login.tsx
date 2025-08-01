import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
        navigate('/');
   
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[url('/your-sage-bg.jpg')] bg-cover bg-center">
      <div className="absolute inset-0 bg-green-100/40 backdrop-blur-[6px] z-0" />

      <div className="relative z-10 max-w-md w-full p-8 rounded-2xl shadow-2xl bg-white/80 backdrop-blur-md border border-green-200">
        <h2 className="text-3xl font-bold text-center text-green-800 mb-6">Welcome Back</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <input
            className="w-full p-3 border border-green-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className="w-full p-3 border border-green-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            className="w-full bg-green-600 hover:bg-green-700 text-white p-3 rounded-xl font-semibold transition-colors duration-300"
            type="submit"
          >
            Login
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-green-700">
          Don’t have an account?{" "}
          <Link to="/signup" className="font-medium underline hover:text-green-900">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
