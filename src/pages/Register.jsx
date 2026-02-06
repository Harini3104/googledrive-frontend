import { useState } from "react";
import api from "../services/api";

export default function Register() {
  const [form, setForm] = useState({
    email: "",
    firstName: "",
    lastName: "",
    password: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/auth/register", form);
    alert("Registered! Check email for activation.");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">
          Register
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input name="email" placeholder="Email" onChange={handleChange} className="w-full border px-3 py-2 rounded" />
          <input name="firstName" placeholder="First Name" onChange={handleChange} className="w-full border px-3 py-2 rounded" />
          <input name="lastName" placeholder="Last Name" onChange={handleChange} className="w-full border px-3 py-2 rounded" />
          <input name="password" type="password" placeholder="Password" onChange={handleChange} className="w-full border px-3 py-2 rounded" />

          <button className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">
            Register
          </button>
        </form>
      </div>
    </div>
  );
}
