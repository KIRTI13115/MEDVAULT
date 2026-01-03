import React, { useState, useContext } from "react";
import api from "../utils/api";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function AccountSetup() {
  const navigate = useNavigate();
  const { completeProfile } = useContext(AuthContext);

  const [form, setForm] = useState({
    age: "",
    gender: "",
    height: "",
    weight: "",
    blood_group: "",
    conditions: "",
    allergies: "",
    medications: "",
    lifestyle: "",
    smoking: "",
    alcohol: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/profile/update", form);

      completeProfile();      
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-16">

      
      <div className="bg-[#b6b6f2] rounded-3xl shadow-lg p-10 text-center">

        <h2 className="text-4xl font-extrabold mb-4">Complete Your Profile</h2>

        <p className="text-gray-700 text-sm max-w-md mx-auto mb-10 leading-relaxed">
          Provide your basic health details to personalise your experience.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6 text-left">

         
          <input
            name="age"
            placeholder="Age"
            value={form.age}
            onChange={handleChange}
            className="w-full p-3 rounded-full border border-gray-300 text-center"
          />

          
          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            className="w-full p-3 rounded-full border border-gray-300 text-center"
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          
          <input
            name="height"
            placeholder="Height (cm)"
            value={form.height}
            onChange={handleChange}
            className="w-full p-3 rounded-full border border-gray-300 text-center"
          />

          
          <input
            name="weight"
            placeholder="Weight (kg)"
            value={form.weight}
            onChange={handleChange}
            className="w-full p-3 rounded-full border border-gray-300 text-center"
          />

         
          <select
            name="blood_group"
            value={form.blood_group}
            onChange={handleChange}
            className="w-full p-3 rounded-full border border-gray-300 text-center"
          >
            <option value="">Select Blood Group</option>
            {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map((bg) => (
              <option key={bg} value={bg}>{bg}</option>
            ))}
          </select>

         
          <input
            name="conditions"
            placeholder="Existing Medical Conditions"
            value={form.conditions}
            onChange={handleChange}
            className="w-full p-3 rounded-full border border-gray-300 text-center"
          />

         
          <input
            name="allergies"
            placeholder="Allergies"
            value={form.allergies}
            onChange={handleChange}
            className="w-full p-3 rounded-full border border-gray-300 text-center"
          />

          
          <input
            name="medications"
            placeholder="Current Medications"
            value={form.medications}
            onChange={handleChange}
            className="w-full p-3 rounded-full border border-gray-300 text-center"
          />

          
          <input
            name="lifestyle"
            placeholder="Lifestyle (e.g., active, sedentary)"
            value={form.lifestyle}
            onChange={handleChange}
            className="w-full p-3 rounded-full border border-gray-300 text-center"
          />

          
          <select
            name="smoking"
            value={form.smoking}
            onChange={handleChange}
            className="w-full p-3 rounded-full border border-gray-300 text-center"
          >
            <option value="">Smoking Status</option>
            <option value="No">No</option>
            <option value="Occasionally">Occasionally</option>
            <option value="Regularly">Regularly</option>
          </select>

          
          <select
            name="alcohol"
            value={form.alcohol}
            onChange={handleChange}
            className="w-full p-3 rounded-full border border-gray-300 text-center"
          >
            <option value="">Alcohol Consumption</option>
            <option value="No">No</option>
            <option value="Occasionally">Occasionally</option>
            <option value="Regularly">Regularly</option>
          </select>

         
          <button className="w-full bg-black text-white py-3 rounded-full hover:bg-gray-900 transition">
            Save & Continue
          </button>
        </form>

      </div>
    </div>
  );
}
