import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || !confirmPassword) {
      alert("Please fill all fields.");
      return;
    }
    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    // Store dummy credentials (you can integrate backend later)
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);
    alert("Account created! You can now log in.");
    navigate("/login");
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[url('/your-sage-bg.jpg')] bg-cover bg-center">
       <div className="w-full max-w-md bg-white/90 rounded-xl p-8 shadow-lg border border-sage-300">
        <h2 className="text-2xl font-bold text-center text-sage-700 mb-6">Create an Account</h2>
        <form onSubmit={handleSignup} className="space-y-4">
          <input
            type="email"
            className="w-full p-2 border rounded focus:outline-sage-500"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            className="w-full p-2 border rounded focus:outline-sage-500"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <input
            type="password"
            className="w-full p-2 border rounded focus:outline-sage-500"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <button
            type="submit"
         className="w-full bg-green-600 hover:bg-green-700 text-white p-3 rounded-xl font-semibold transition-colors duration-300"
           >
            Sign Up
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-green-700">
          Already have an account?{" "}
          <span
            className="text-sage-600 hover:underline cursor-pointer"
            onClick={() => navigate("/login")}
          >
            Log in here
          </span>
        </p>
      </div>
    </div>
  );
};

export default Signup;
