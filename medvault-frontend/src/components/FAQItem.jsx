import { useState } from "react";

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="bg-white/60 p-6 rounded-xl shadow-md cursor-pointer transition-all"
      onClick={() => setOpen(!open)}
    >
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold text-black">{question}</h3>

        <span className="text-3xl font-bold text-black">
          {open ? "−" : "+"}
        </span>
      </div>

      
      <div
        className={`transition-all duration-300 overflow-hidden ${
          open ? "max-h-40 mt-3" : "max-h-0"
        }`}
      >
        <p className="text-black text-md">{answer}</p>
      </div>
    </div>
  );
}

export default FAQItem;
