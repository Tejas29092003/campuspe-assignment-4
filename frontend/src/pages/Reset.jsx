import axios from "axios";
import { useState } from "react";

export default function Reset() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReset = async () => {

    if (!email || !password || !confirm) {
      alert("Fill all fields");
      return;
    }

    if (password !== confirm) {
      alert("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      await axios.post("http://localhost:5000/api/auth/reset-password", {
        email,
        password
      });

      alert("Password updated successfully");

      // redirect to login
      window.location.href = "/";

    } catch (err) {
      alert("Error updating password");
    }

    setLoading(false);
  };

  return (
    // Cream background (same as all pages)
    <div className="flex justify-center items-center min-h-screen bg-[#fdf6ec] px-4">

      {/* Card */}
      <div className="bg-[#fffaf3] border border-orange-200 p-6 rounded-xl shadow-md w-full max-w-sm">

        <h2 className="text-xl font-semibold mb-4 text-center text-gray-800">
          Reset Password
        </h2>

        {/* EMAIL */}
        <input
          className="w-full border border-orange-200 p-2 mb-3 rounded bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* NEW PASSWORD */}
        <input
          type="password"
          className="w-full border border-orange-200 p-2 mb-3 rounded bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="New Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* CONFIRM PASSWORD */}
        <input
          type="password"
          className="w-full border border-orange-200 p-2 mb-4 rounded bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="Confirm Password"
          onChange={(e) => setConfirm(e.target.value)}
        />

        {/* UPDATE BUTTON */}
        <button
          onClick={handleReset}
          disabled={loading}
          className={`w-full py-2 rounded text-white transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-indigo-500 hover:bg-indigo-600"
          }`}
        >
          {loading ? "Updating..." : "Update Password"}
        </button>

      </div>
    </div>
  );
}