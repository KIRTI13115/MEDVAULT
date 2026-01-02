import React, { useEffect, useState } from "react";

export default function Chatbot() {
  const [documents, setDocuments] = useState([]);
  const [selectedDoc, setSelectedDoc] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [instructions, setInstructions] = useState("");
  

  const formatTime = () => {
  const d = new Date();
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

 
 useEffect(() => {
  fetch("http://127.0.0.1:5000/documents/list", {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("access_token")}`
    }
  })
    .then(res => res.json())
    .then(data => {
      console.log("Fetched documents:", data);
      setDocuments(data.documents || []);
    });
}, []);

 const handleSummarize = async () => {
  if (!selectedDoc) {
    alert("Please select a document first.");
    return;
  }

  setLoading(true);

  try {
    const res = await fetch("http://127.0.0.1:5000/api/summarize", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        document_id: selectedDoc,
        instructions: instructions || "Summarize the medical report",
      }),
    });

    const data = await res.json();
    console.log("Summary result:", data);

    if (data.summary) {

      
      setMessages(prev => [
        ...prev,
        {
          role: "user",
          text: instructions || "Summarize this document",
          time: formatTime(),
        },
      ]);

      
      setMessages(prev => [
        ...prev,
        {
          role: "assistant",
          text: data.summary,
          time: formatTime(),
        },
      ]);
    }

  } catch (error) {
    console.error(error);
  }

  setLoading(false);
};



 return (
    <div className="max-w-3xl mx-auto h-[90vh] flex flex-col p-4 pt-24">

      
      <div className="bg-[#aa73bd] text-white p-4 rounded-lg shadow mb-4">
        <h1 className="text-2xl font-bold">AI Medical Assistant</h1>
        <p className="text-sm opacity-90">Upload documents → get instant intelligent insights</p>
      </div>

      
      <div className="bg-white p-4 rounded-lg shadow mb-4">
        <label className="font-semibold">Select Your Document:</label>

        <select
          className="border p-2 rounded w-full mt-2"
          value={selectedDoc}
          onChange={(e) => setSelectedDoc(e.target.value)}
        >
          <option value="">-- Choose Document --</option>
          {documents.map((doc) => (
            <option key={doc.doc_id} value={doc.doc_id}>
              {doc.original_name}
            </option>
          ))}
        </select>

        <textarea
          className="border p-2 rounded w-full mt-3"
          placeholder="Enter custom instructions (optional)"
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
        />
      </div>

     
      <div className="flex-1 overflow-y-auto bg-gray-100 p-4 rounded-lg shadow-inner space-y-4">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`max-w-[80%] p-3 rounded-xl shadow transition-all duration-300 ${
              msg.role === "user"
                ? "bg-[#6C63FF] text-white ml-auto"
                : "bg-white text-gray-900 mr-auto"
            }`}
          >
            <p className="whitespace-pre-wrap">{msg.text}</p>
            <div className="text-xs opacity-60 mt-1 text-right">{msg.time}</div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center space-x-2 bg-white p-3 rounded-xl shadow w-24 animate-pulse">
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-300"></div>
          </div>
        )}
      </div>

     
      <div className="mt-4">
        <button
          onClick={handleSummarize}
          disabled={loading}
          className="w-full bg-[#aa73bd] hover:bg-[#5A54E8] text-white font-semibold px-6 py-3 rounded-lg shadow transition"
        >
          {loading ? "Analyzing document..." : "Summarize Document"}
        </button>
      </div>

    </div>
  );

}
