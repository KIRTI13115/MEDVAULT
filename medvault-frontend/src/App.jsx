import React, { useContext } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import ScrollToHash from "./components/Scrolltohash";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AccountSetup from "./pages/AccountSetup";
import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import Documents from "./pages/Documents";
import { AuthContext } from "./context/AuthContext";
import Chatbot from "./pages/Chatbot";

export default function App() {
  const { activePopup, setActivePopup } = useContext(AuthContext);

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToHash />

      
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login open={true} />} />
          <Route path="/signup" element={<Signup open={true} />} />

          <Route path="/account-setup" element={<ProtectedRoute><AccountSetup /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/upload" element={<ProtectedRoute><Upload /></ProtectedRoute>} />
          <Route path="/documents" element={<ProtectedRoute><Documents /></ProtectedRoute>} />
         

<Route
  path="/chatbot"
  element={
    <ProtectedRoute>
      <Chatbot />
    </ProtectedRoute>
  }
/>

        </Routes>

        
        {activePopup === "login" && (
          <Login open={true} setOpen={() => setActivePopup(null)} />
        )}

        {activePopup === "signup" && (
          <Signup open={true} setOpen={() => setActivePopup(null)} />
        )}
      </main>

      <Footer />
    </div>
  );
}
