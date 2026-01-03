import React, { useEffect, useState } from "react";
import api from "../utils/api";

export default function Documents() {
  const [docs, setDocs] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/documents/list");
        setDocs(res.data.documents || []);
      } catch (err) {
      }
    })();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-semibold text-brandBlue-600 mb-4">Your Documents</h1>
      <div className="space-y-2">
        {docs.length === 0 && <div className="text-sm text-slate-600">No documents uploaded yet.</div>}
        {docs.map(d => (
          <div className="card flex justify-between items-center" key={d.doc_id}>
            <div>
              <div className="font-medium">{d.original_name || d.file_name}</div>
              <div className="text-sm text-slate-500">{d.file_type} • {new Date(d.uploaded_at).toLocaleString()}</div>
            </div>
            <a href={d.file_path} target="_blank" rel="noreferrer" className="text-brandBlue-600">View</a>
          </div>
        ))}
      </div>
    </div>
  );
}
