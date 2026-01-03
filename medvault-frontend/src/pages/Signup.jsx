import React, { useState, useContext } from "react";
import AuthModal from "../components/AuthModal";
import api from "../utils/api";
import signupIllustration from "../assets/signup.jpg";
import { parseError } from "../utils/parseError";
import { AuthContext } from "../context/AuthContext";

export default function Signup({ open, setOpen }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const { setActivePopup } = useContext(AuthContext); 

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/auth/signup", form);
      console.log("Signup success:", res.data);

    
      setOpen(false);

      
      setActivePopup("login");

    } catch (err) {
      console.error("Signup Error:", err);
      setError(parseError(err));
    }
  };

  return (
    <AuthModal open={open} onClose={() => setOpen(false)}>
      <div className="flex flex-col md:flex-row">

        
        <div className="hidden md:flex w-1/2 bg-blue-50 items-center justify-center p-8">
          <img src={signupIllustration} alt="" className="w-64" />
        </div>

       
        <div className="w-full md:w-1/2 p-8">
          <h2 className="text-2xl font-semibold text-blue-700">Create Account</h2>

          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <input
              name="name"
              placeholder="Full name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full p-2 border rounded"
            />

            <input
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full p-2 border rounded"
            />

            <input
              name="password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full p-2 border rounded"
            />

            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">
              Sign Up
            </button>
          </form>

          <p className="text-sm mt-3">
            Already have an account?{" "}
            <button
              onClick={() => {
                setOpen(false);
                setActivePopup("login");
              }}
              className="text-blue-700 underline"
            >
              Login
            </button>
          </p>
        </div>
      </div>
    </AuthModal>
  );
}
