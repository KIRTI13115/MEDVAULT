import React from "react";

export default function Footer() {
  return (
    <footer className="bg-white mt-8 border-t">
      <div className="container mx-auto px-4 py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} MedVault — A friendly medical assistant study project.
      </div>
    </footer>
  );
}
