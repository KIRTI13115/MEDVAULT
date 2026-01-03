import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { isAuthenticated, isProfileComplete } = useContext(AuthContext);

  const loggedIn = isAuthenticated;
  const profileComplete = isProfileComplete;

  return (
    <nav className="w-full flex items-center justify-between px-8 py-4 bg-[#c1c1da] fixed top-0 left-0 z-50">

      
      <div className="flex items-center space-x-2">
        <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center">
          <span className="text-white font-bold text-sm">+</span>
        </div>
        <h1 className="text-black font-bold text-xl tracking-wide">
          MEDVAULT
        </h1>
      </div>

      
      <div className="flex items-center space-x-8 text-black font-semibold">

       
        {!loggedIn && (
          <>
            <NavLink to="/" className="px-4 py-2 rounded-md bg-black text-white">
              Home
            </NavLink>
            <a href="/#about" className="px-4 py-2 rounded-md hover:bg-black hover:text-white">
              About
            </a>
            <a href="/#contact" className="px-4 py-2 rounded-md hover:bg-black hover:text-white">
              Contact
            </a>
          </>
        )}

        
        {loggedIn && !profileComplete && (
          <NavLink
            to="/account-setup"
            className={({ isActive }) =>
              `px-4 py-2 rounded-md ${
                isActive ? "bg-black text-white" : "hover:bg-black hover:text-white"
              }`
            }
          >
            Account Setup
          </NavLink>
        )}

        
        {loggedIn && profileComplete && (
          <>
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `px-4 py-2 rounded-md ${
                  isActive ? "bg-black text-white" : "hover:bg-black hover:text-white"
                }`
              }
            >
              Dashboard
            </NavLink>

            <NavLink
              to="/upload"
              className={({ isActive }) =>
                `px-4 py-2 rounded-md ${
                  isActive ? "bg-black text-white" : "hover:bg-black hover:text-white"
                }`
              }
            >
              Upload
            </NavLink>

            <NavLink
              to="/chatbot"
              className="px-4 py-2 rounded-md hover:bg-black hover:text-white"
            >
              Chatbot
            </NavLink>
          </>
        )}
      </div>

      
      {!loggedIn ? (
        <NavLink
          to="/login"
          className="px-6 py-2 border border-black text-black rounded-full font-semibold hover:bg-black hover:text-white transition"
        >
          LOGIN
        </NavLink>
      ) : (
        <button
          onClick={() => {
            localStorage.removeItem("access_token");
            localStorage.removeItem("profile_complete");
            window.location.href = "/";
          }}
          className="px-6 py-2 border border-black text-black rounded-full font-semibold hover:bg-black hover:text-white transition"
        >
          LOGOUT
        </button>
      )}
    </nav>
  );
}
