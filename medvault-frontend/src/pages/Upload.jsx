import React, { useState } from "react";
import api from "../utils/api";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [tag, setTag] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!file) return setMessage("Pick a file first.");
    const fd = new FormData();
    fd.append("file", file);
    fd.append("tag", tag);

    try {
      await api.post("/documents/upload", fd);
      setMessage("Uploaded!");
    } catch (err) {
      setMessage("Upload failed");
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 pt-20">
      <div className="bg-[#b6b6f2] rounded-3xl shadow-lg p-12 text-center">

        
        <h2 className="text-4xl font-extrabold mb-4">UPLOADS</h2>

       
        <p className="text-gray-700 text-sm max-w-md mx-auto mb-10 leading-relaxed">
          Be it your reports or prescriptions store them here and be worry less
          about losing them
        </p>

        <form onSubmit={onSubmit} className="space-y-6">

          
          <p className="text-lg font-semibold">Choose file</p>

          
          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            className="mx-auto block"
          />

          
          <input
            placeholder="Add a tag (like report, prescription)"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            className="w-full p-3 rounded-full border border-gray-300 text-center focus:outline-none"
          />

         
          <button className="bg-black text-white px-8 py-2 rounded-full hover:bg-gray-900 transition">
            Upload
          </button>
        </form>

        {message && (
          <div className="mt-4 text-sm text-gray-700">{message}</div>
        )}

      </div>
    </div>
  );
}
