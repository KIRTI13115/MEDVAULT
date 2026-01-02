import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import AuthModal from "../components/AuthModal";
import api from "../utils/api";
import loginIllustration from "../assets/login.jpg";
import { parseError } from "../utils/parseError";
import { AuthContext } from "../context/AuthContext";

export default function Login({ open, setOpen }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const {
    login,
    completeProfile,
    setActivePopup,
  } = useContext(AuthContext);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
     
      const res = await api.post("/auth/login", form);
      const token = res.data?.access_token;
     const profileRes = await api.get("/profile/get");
console.log("PROFILE DATA:", profileRes.data);

      if (!token) {
        setError("Login failed");
        return;
      }

      
      login(token);

      
      let profile = {};
      try {
        const profileRes = await api.get("/profile/get");
        profile = profileRes.data?.profile || {};
      } catch (err) {}

      const isComplete =
        profile.age ||
        profile.gender ||
        profile.height ||
        profile.weight;

      if (isComplete) {
        completeProfile();
      }

      
      setOpen(false);
      setActivePopup(null);

      
      navigate(isComplete ? "/dashboard" : "/account-setup");

    } catch (err) {
      console.error(err);
      setError(parseError(err));
    }
  };

  return (
    <AuthModal open={open} onClose={() => setOpen(false)}>
      <div className="flex flex-col md:flex-row">

        
        <div className="hidden md:flex w-1/2 bg-blue-50 items-center justify-center p-8">
          <img src={loginIllustration} alt="" className="w-64" />
        </div>

        
        <div className="w-full md:w-1/2 p-8">
          <h2 className="text-2xl font-semibold text-blue-700">Welcome Back!</h2>
          <p className="text-sm text-gray-500">
            Don’t have an account?{" "}
            <button
              className="text-blue-700 underline"
              onClick={() => {
                setOpen(false);
                setActivePopup("signup");
              }}
            >
              Sign up
            </button>
          </p>

          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <label className="text-sm font-medium">Email</label>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full p-2 border rounded mt-1"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                className="w-full p-2 border rounded mt-1"
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" /> Keep me logged in
              </label>
              <a href="#" className="text-blue-600 hover:underline">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </AuthModal>
  );
}
