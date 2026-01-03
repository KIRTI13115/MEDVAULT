import FAQItem from "../components/FAQItem";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";


export default function Home() {
   const { setActivePopup } = useContext(AuthContext); 
  return (
    <div className="w-full bg-[#c1c1da] pt-15">

     
      <section className="min-h-screen flex flex-col lg:flex-row items-center justify-between px-8 lg:px-16">
        
        <div className="max-w-xl">
          <p className="tracking-widest text-black text-lg">YOUR DIGITAL</p>

          <h1 className="slide-text font-[ImpactCustom] text-[90px] sm:text-[100px] font-black text-black leading-[110px] drop-shadow-lg">
            MEDICAL
          </h1>

          <h1 className="slide-text font-[ImpactCustom] text-[90px] sm:text-[100px] font-black text-black leading-[110px] drop-shadow-lg -mt-4">
            VAULT
          </h1>

          <p className="mt-6 text-black text-lg leading-relaxed">
            Upload prescriptions, track your medical history, store documents,
            and receive AI-powered insights — all in one secure place.
          </p>

          
         <div className="flex items-center space-x-6 mt-10">
            <button
              className="bg-black text-white px-8 py-3 rounded-xl text-lg font-semibold shadow-md hover:opacity-90"
              onClick={() => setActivePopup("signup")}   
            >
              GET STARTED
            </button>

            <button
              onClick={() => setActivePopup("login")}    
              className="border border-black px-10 py-3 rounded-xl text-lg font-semibold hover:bg-black hover:text-white transition"
            >
              LOGIN
            </button>
          </div>
        </div>

        

        
        <div className="relative mt-10 lg:mt-0">
          <div className="absolute inset-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-[#b5b5ce] opacity-40 blur-2xl"></div>

          <img
            src="/src/assets/hero-doctor.jpg"
            alt="Doctor Illustration"
            className="relative w-[300px] sm:w-[600px] drop-shadow-xl rounded-xl"
          />
        </div>
      </section>

    
<section id="features" className="w-full py-24 bg-[#c1c1da]">
  <h2 className="text-4xl sm:text-5xl font-bold text-center text-black mb-16">
    Key Features
  </h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 px-6 sm:px-12 lg:px-20">
    
    <div className="bg-white p-8 rounded-2xl shadow-xl">
      <h3 className="text-xl font-semibold mb-3">Secure Document Storage</h3>
      <p className="text-gray-700 leading-relaxed">
        Store all your medical reports, prescriptions, and history safely.
      </p>
    </div>

    <div className="bg-white p-8 rounded-2xl shadow-xl">
      <h3 className="text-xl font-semibold mb-3">AI Health Insights</h3>
      <p className="text-gray-700 leading-relaxed">
        Get automated health analysis from your uploaded medical data.
      </p>
    </div>

    <div className="bg-white p-8 rounded-2xl shadow-xl">
      <h3 className="text-xl font-semibold mb-3">Easy Upload System</h3>
      <p className="text-gray-700 leading-relaxed">
        Upload reports instantly via PDF, image, or scan.
      </p>
    </div>

    <div className="bg-white p-8 rounded-2xl shadow-xl">
      <h3 className="text-xl font-semibold mb-3">Organized Dashboard</h3>
      <p className="text-gray-700 leading-relaxed">
        All your medical information neatly organized in one place.
      </p>
    </div>

  </div>
</section>


      
<section
  id="about"
  className="w-full py-24 bg-[#c1c1da] flex flex-col items-center text-center"
>
  <div className="max-w-4xl px-4">
    <h2 className="text-4xl sm:text-5xl font-bold mb-8 text-black">
      About Us
    </h2>
    <p className="text-gray-800 text-lg leading-relaxed">
      MedVault is your secure digital health companion. We simplify the way you
      manage your medical history by providing a centralized and organized
      platform for storing reports, prescriptions, and personal health data.
      With AI-powered insights and seamless uploads, MedVault enhances your
      ability to understand and track your health better.
    </p>
  </div>
</section>


   
<section id="testimonials" className="py-32 px-4 lg:px-16 overflow-hidden">
  <h2 className="text-5xl font-extrabold text-black text-center mb-16 tracking-wide">
    What Our Users Have To Say
  </h2>

  
  <div className="relative w-full overflow-hidden">

    
    <div className="flex gap-8 animate-marquee ">
      
      {[
        { text: "MedVault made my medical records easy to manage. Lifesaver!", name: "Priya Sharma" },
        { text: "The AI insights helped me understand my reports better.", name: "Rahul Verma" },
        { text: "Everything is so smooth and organized. Highly recommended.", name: "Aditi Nair" },
        { text: "I finally have all my medical files in one place. Super convenient!", name: "Karan Mehta" },
        { text: "The reminders and tracking help me stay on top of everything.", name: "Sneha Kulkarni" },
        { text: "Incredibly easy to use and beautifully designed. Love it!", name: "Riya Patel" },
      ].map((item, index) => (
        <div key={index} className="min-w-[350px] bg-white/60 p-8 rounded-2xl shadow-lg">
          <p className="text-black text-lg leading-relaxed">"{item.text}"</p>
          <h4 className="text-black font-bold mt-4 text-lg">— {item.name}</h4>
          <span className="text-yellow-500 text-2xl mt-3 block">★★★★★</span>
        </div>
      ))}

      
      {[
        { text: "MedVault made my medical records easy to manage. Lifesaver!", name: "Priya Sharma" },
        { text: "The AI insights helped me understand my reports better.", name: "Rahul Verma" },
        { text: "Everything is so smooth and organized. Highly recommended.", name: "Aditi Nair" },
        { text: "I finally have all my medical files in one place. Super convenient!", name: "Karan Mehta" },
        { text: "The reminders and tracking help me stay on top of everything.", name: "Sneha Kulkarni" },
        { text: "Incredibly easy to use and beautifully designed. Love it!", name: "Riya Patel" },
      ].map((item, index) => (
        <div key={index + 10} className="min-w-[350px] bg-white/60 p-8 rounded-2xl shadow-lg">
          <p className="text-black text-lg leading-relaxed">"{item.text}"</p>
          <h4 className="text-black font-bold mt-4 text-lg">— {item.name}</h4>
          <span className="text-yellow-500 text-2xl mt-3 block">★★★★★</span>
        </div>
      ))}
    </div>
  </div>
</section>





     
<section id="faqs" className="py-28 px-8 lg:px-20 bg-[#b8b8d2]">
  <h2 className="text-5xl font-extrabold text-black text-center mb-16">
    Frequently Asked Questions
  </h2>

  <div className="max-w-3xl mx-auto space-y-6">
    
   
    <FAQItem
      question="Is my data secure?"
      answer="Absolutely. All your medical documents are encrypted and stored safely with industry-level protection."
    />

    <FAQItem
      question="Can I upload images?"
      answer="Yes! You can upload PDFs, JPG, JPEG, PNG, and scanned documents easily."
    />

    <FAQItem
      question="Does MedVault provide medical advice?"
      answer="MedVault provides AI-generated insights, but for actual medical decisions, always consult a doctor."
    />

    <FAQItem
      question="Is MedVault free to use?"
      answer="Yes! The basic features are completely free. Additional features may come in a Pro version later."
    />

    <FAQItem
      question="Can I access my data on multiple devices?"
      answer="Absolutely. Your data is synced securely across all your logged-in devices."
    />

    <FAQItem
      question="What if I lose my phone?"
      answer="Your data is stored securely in the cloud. Simply log in from another device to access everything."
    />

  </div>
</section>


    
<section id="contact" className="py-24 px-8 lg:px-16 text-center">
  <h2 className="text-4xl font-bold text-black mb-6">
    Contact Us
  </h2>

  <p className="text-black text-lg mb-6 max-w-2xl mx-auto">
    Have questions or need help? Reach out anytime.
  </p>

  <div className="bg-white/40 p-8 rounded-xl shadow-md max-w-md mx-auto">
    <p className="text-black text-lg">
      <strong>Email:</strong> support@medvault.com
    </p>
    <p className="text-black text-lg mt-3">
      <strong>Phone:</strong> +91 98765 XXXXX
    </p>
  </div>
</section>


    </div>
  );
}
