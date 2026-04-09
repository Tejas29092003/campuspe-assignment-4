import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Profile() {

  const navigate = useNavigate();

  // get theme from localStorage
  const dark = localStorage.getItem("dark") === "true";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [image, setImage] = useState(null);

  // load saved profile
  useEffect(() => {
    const email = localStorage.getItem("userEmail");
    const profileKey = `profile_${email}`;

    const saved = JSON.parse(localStorage.getItem(profileKey));

    if (saved) {
      setName(saved.name || "");
      setEmail(saved.email || "");
      setImage(saved.image || null);
    }
  }, []);

  // update profile
  const handleUpdate = () => {
    if (!name || !email) {
      alert("Please fill all fields");
      return;
    }

    const userData = { name, email, image };
    const emailKey = localStorage.getItem("userEmail");
    const profileKey = `profile_${emailKey}`;

    localStorage.setItem(profileKey, JSON.stringify(userData));

    alert("Profile updated successfully");

    // redirect to dashboard
    window.location.href = "/dashboard";
  };

  // image upload preview
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  /*
    Theme styles (same as dashboard)
  */
  const themeClasses = {
    background: dark
      ? "bg-[#0b1120] text-white"
      : "bg-[#fdf6ec] text-gray-900",

    card: dark
      ? "bg-[#1e293b] border border-gray-800"
      : "bg-[#fffaf3] border border-orange-200 shadow-md",

    input: dark
      ? "bg-[#020617] text-white border-gray-700 placeholder-gray-500"
      : "bg-white text-gray-900 border-orange-200 placeholder-gray-400",

    button: dark
      ? "bg-indigo-600 hover:bg-indigo-700"
      : "bg-indigo-500 hover:bg-indigo-600"
  };

  return (
    <div className={`min-h-screen flex justify-center items-center px-4 ${themeClasses.background}`}>

      {/* PROFILE CARD */}
      <div className={`p-6 rounded-xl w-full max-w-sm text-center ${themeClasses.card}`}>

        <h2 className="text-xl font-bold mb-4">
          Profile
        </h2>

        {/* PROFILE IMAGE */}
        {image && (
          <img
            src={image}
            alt="profile"
            className="w-24 h-24 rounded-full mx-auto mb-3 object-cover border"
          />
        )}

        {/* FILE INPUT */}
        <input
          type="file"
          onChange={handleImage}
          className="mb-3 w-full text-sm"
        />

        {/* NAME */}
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          className={`w-full p-2 mb-3 rounded border ${themeClasses.input}`}
        />

        {/* EMAIL */}
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className={`w-full p-2 mb-3 rounded border ${themeClasses.input}`}
        />

        {/* UPDATE BUTTON */}
        <button
          onClick={handleUpdate}
          className={`w-full text-white py-2 rounded transition ${themeClasses.button}`}
        >
          Update Profile
        </button>

      </div>
    </div>
  );
}