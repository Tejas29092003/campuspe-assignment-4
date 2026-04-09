import api from "../api/axios";
import { useState } from "react";

export default function Forgot() {

  // email state
  const [email, setEmail] = useState("");

  // loading + messages
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // handle submit
  const handleSubmit = async () => {

    // reset messages
    setError("");
    setSuccess("");

    // validation
    if (!email) {
      setError("Please enter email");
      return;
    }

    setLoading(true);

    try {
      await api.post("/auth/forgot-password", { email });

      // success message
      setSuccess("Reset link sent");

      // redirect after short delay
      setTimeout(() => {
        window.location.href = "/reset";
      }, 1000);

    } catch (err) {
      setError(err.response?.data?.msg || "User not found");
    }

    setLoading(false);
  };

  return (
    // Cream background (same as dashboard)
    <div className="flex justify-center items-center h-screen bg-[#fdf6ec]">

      {/* Card */}
      <div className="bg-[#fffaf3] border border-orange-200 p-6 rounded-xl shadow-md w-80">

        <h2 className="text-xl font-semibold mb-4 text-center text-gray-800">
          Forgot Password
        </h2>

        {/* SUCCESS BOX */}
        {success && (
          <div className="bg-green-100 text-green-700 p-2 rounded mb-2 text-center">
            {success}
          </div>
        )}

        {/* ERROR BOX */}
        {error && (
          <div className="bg-red-100 text-red-700 p-2 rounded mb-2 text-center">
            {error}
          </div>
        )}

        {/* Email Input */}
        <input
          className="w-full border border-orange-200 p-2 mb-3 rounded bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className={`w-full py-2 rounded text-white transition ${
            loading
              ? "bg-gray-400"
              : "bg-indigo-500 hover:bg-indigo-600"
          }`}
        >
          {loading ? "Sending..." : "Submit"}
        </button>

      </div>
    </div>
  );
}