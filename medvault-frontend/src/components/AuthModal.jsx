import React from "react";

export default function AuthModal({ open, onClose, children }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      
      <div className="relative bg-white rounded-xl shadow-xl overflow-hidden 
                      w-[90%] max-w-3xl animate-slideUp">
        {children}
      </div>
    </div>
  );
}
