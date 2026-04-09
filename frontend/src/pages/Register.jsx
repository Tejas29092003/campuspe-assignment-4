import { useState } from "react";
import api from "../api/axios";
import { toast } from "react-toastify";

export default function Register() {

  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const [loading, setLoading] = useState(false);

  const register = async () => {

    if (!data.name || !data.email || !data.phone || !data.password || !data.confirmPassword) {
      toast.error("All fields are required");
      return;
    }

    if (data.password !== data.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      await api.post("/auth/register", {
        name: data.name,
        email: data.email,
        phone: data.phone,
        password: data.password
      });

      toast.success("Registered successfully");

      setTimeout(() => {
        window.location.href = "/";
      }, 1000);

    } catch (err) {
      toast.error(err.response?.data?.msg || "Registration failed");
    }

    setLoading(false);
  };

  return (
    // Cream background (same as other pages)
    <div className="flex justify-center items-center min-h-screen bg-[#fdf6ec] px-4">

      {/* Card */}
      <div className="bg-[#fffaf3] border border-orange-200 p-6 rounded-xl shadow-md w-full max-w-sm">

        <h2 className="text-xl font-bold mb-4 text-center text-gray-800">
          Register
        </h2>

        {/* NAME */}
        <input
          className="w-full border border-orange-200 p-2 mb-3 rounded bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="Name"
          value={data.name}
          onChange={(e) => setData({ ...data, name: e.target.value })}
        />

        {/* EMAIL */}
        <input
          className="w-full border border-orange-200 p-2 mb-3 rounded bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="Email"
          value={data.email}
          onChange={(e) => setData({ ...data, email: e.target.value })}
        />

        {/* PHONE */}
        <input
          className="w-full border border-orange-200 p-2 mb-3 rounded bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="Phone"
          value={data.phone}
          onChange={(e) => setData({ ...data, phone: e.target.value })}
        />

        {/* PASSWORD */}
        <input
          type="password"
          className="w-full border border-orange-200 p-2 mb-3 rounded bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="Password"
          value={data.password}
          onChange={(e) => setData({ ...data, password: e.target.value })}
        />

        {/* CONFIRM PASSWORD */}
        <input
          type="password"
          className="w-full border border-orange-200 p-2 mb-4 rounded bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="Confirm Password"
          value={data.confirmPassword}
          onChange={(e) => setData({ ...data, confirmPassword: e.target.value })}
        />

        {/* REGISTER BUTTON */}
        <button
          onClick={register}
          disabled={loading}
          className={`w-full py-2 rounded text-white transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-indigo-500 hover:bg-indigo-600"
          }`}
        >
          {loading ? "Registering..." : "Register"}
        </button>

        {/* LOGIN LINK */}
        <p className="text-center mt-3 text-sm text-gray-700">
          Already have an account?{" "}
          <a href="/" className="text-indigo-500 hover:underline">
            Login
          </a>
        </p>

      </div>
    </div>
  );
}