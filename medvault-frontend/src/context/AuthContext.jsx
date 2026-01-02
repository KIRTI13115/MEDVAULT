import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isProfileComplete, setIsProfileComplete] = useState(false);
  const [activePopup, setActivePopup] = useState(null);

  
  useEffect(() => {
    const token = localStorage.getItem("access_token");
    const profile = localStorage.getItem("profile_complete");

    setIsAuthenticated(!!token);
    setIsProfileComplete(profile === "true");
  }, []);

  
  useEffect(() => {
    localStorage.setItem("profile_complete", isProfileComplete ? "true" : "false");
  }, [isProfileComplete]);

  
  useEffect(() => {
    if (!isAuthenticated) {
      localStorage.removeItem("access_token");
    }
  }, [isAuthenticated]);

  
  const login = (token) => {
    localStorage.setItem("access_token", token);
    setIsAuthenticated(true);
  };

  const completeProfile = () => {
    setIsProfileComplete(true);
    localStorage.setItem("profile_complete", "true");
  };

  const logout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("profile_complete");

    setIsAuthenticated(false);
    setIsProfileComplete(false);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        isProfileComplete,

        login,
        completeProfile,
        logout,

        activePopup,
        setActivePopup,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
