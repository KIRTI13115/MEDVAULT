import React, { useEffect, useState } from "react";
import api from "../utils/api";

export default function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [docs, setDocs] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  
  const normalizeProfile = (data) => {
    const p = data.profile || {};
    const u = data.user || {};

    return {
      name: u.name || "Unknown User",
      email: u.email || "no-email@example.com",
      username: u.username || "",
      age: p.age || "—",
      gender: p.gender || "—",
      height: p.height || "—",
      weight: p.weight || "—",
      blood_group: p.blood_group || "—",
    };
  };

  useEffect(() => {
    (async () => {
      try {
        // --- Profile ---
        const p = await api.get("/profile/get");
        setProfile(normalizeProfile(p.data));

        // --- Docs ---
        const d = await api.get("/documents/list");
        setDocs(d.data.documents || []);
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  // --- Filtered Docs ---
  const filteredDocs = docs.filter((doc) => {
    const match = doc.original_name
      ?.toLowerCase()
      .includes(search.toLowerCase());
    if (!match) return false;

    if (filter === "reports")
      return doc.tag === "report" || doc.tag === "reports";

    if (filter === "prescriptions")
      return doc.tag === "prescription" || doc.tag === "prescriptions";

    if (filter === "others") return !doc.tag;

    return true;
  });

  return (
    <div className="flex min-h-screen mt-16 bg-gray-100">

      {/* SIDEBAR */}
      <aside className="w-72 bg-[#100b2d] text-white flex flex-col p-8 shadow-2xl">

        <div className="flex flex-col items-center">
          <div className="w-24 h-24 rounded-full bg-gray-600 mb-4 shadow-lg"></div>

          <h2 className="text-xl font-semibold">{profile?.name}</h2>
          <p className="text-sm text-gray-300">{profile?.email}</p>
        </div>

      
        <div className="mt-10 w-full space-y-3 text-sm">
          <div className="flex justify-between opacity-90">
            <span>Age</span>
            <span>{profile?.age}</span>
          </div>
          <div className="flex justify-between opacity-90">
            <span>Gender</span>
            <span>{profile?.gender}</span>
          </div>
          <div className="flex justify-between opacity-90">
            <span>Height</span>
            <span>{profile?.height}</span>
          </div>
          <div className="flex justify-between opacity-90">
            <span>Weight</span>
            <span>{profile?.weight}</span>
          </div>
          <div className="flex justify-between opacity-90">
            <span>Blood Group</span>
            <span>{profile?.blood_group}</span>
          </div>
        </div>

        <button className="mt-auto w-full py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm transition">
          Log Out
        </button>

      </aside>

      
      <main className="flex-1 p-12">

    
        <div className="flex justify-between items-start mb-10">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-1">
              Your Documents
            </h1>
            <p className="text-gray-500 text-sm">
              {filteredDocs.length} documents found
            </p>
          </div>

          <input
            type="text"
            placeholder="Search documents..."
            className="w-72 px-4 py-2 rounded-full bg-white border shadow-sm text-sm outline-none focus:ring-2 focus:ring-purple-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        
        <div className="flex gap-3 mb-8">
          {["all", "reports", "prescriptions", "others"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition ${
                filter === f
                  ? "bg-purple-600 text-white"
                  : "bg-white border shadow-sm hover:bg-gray-50"
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        
        <div className="bg-white shadow-md rounded-xl p-6">
          {filteredDocs.length === 0 ? (
            <div className="text-center text-gray-500 py-10 text-sm">
              No matching documents
            </div>
          ) : (
            <div className="divide-y">
              {filteredDocs.map((doc) => (
                <div
                  key={doc.doc_id}
                  className="py-4 flex justify-between items-center hover:bg-gray-50 px-2 rounded-lg transition"
                >
                  <div>
                    <p className="font-medium text-gray-800">
                      {doc.original_name}
                    </p>
                    <p className="text-xs text-gray-400 capitalize">
                      {doc.tag || "Uncategorized"}
                    </p>
                  </div>

                  <span className="text-xs text-gray-500">
                    {new Date(doc.uploaded_at).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

      </main>
    </div>
  );
}
