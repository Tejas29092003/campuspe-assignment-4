import api from "../api/axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaMoon, FaSun } from "react-icons/fa";

export default function Dashboard() {

  const navigate = useNavigate();

  const [showForm, setShowForm] = useState(false);
  const [items, setItems] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  const [dark, setDark] = useState(() => {
    return localStorage.getItem("dark") === "true";
  });

  const [page, setPage] = useState(1);
  const itemsPerPage = 3;

  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [editDesc, setEditDesc] = useState("");

  const email = localStorage.getItem("userEmail");
  const profileKey = `profile_${email}`;
  const profile = JSON.parse(localStorage.getItem(profileKey)) || {};

  const themeClasses = {
    background: dark
      ? "bg-[#0b1120] text-white"
      : "bg-[#fdf6ec] text-gray-900",

    navbar: dark
      ? "bg-[#020617] border-b border-gray-800"
      : "bg-[#fef3e7] border-b border-orange-200 shadow-sm",

    card: dark
      ? "bg-[#1e293b] border border-gray-800"
      : "bg-[#fffaf3] border border-orange-200 shadow-sm",

    input: dark
      ? "bg-[#020617] text-white border-gray-700 placeholder-gray-500"
      : "bg-white text-gray-900 border-orange-200 placeholder-gray-400",

    panel: dark
      ? "bg-[#020617] border border-gray-800"
      : "bg-[#fffaf3] border border-orange-200 shadow-sm"
  };

  const getItems = async () => {
    const res = await api.get("/items");
    setItems(res.data);
  };

  useEffect(() => {
    getItems();
  }, []);

  const addItem = async () => {
    if (!title) return;

    setLoading(true);
    await api.post("/items", { title, description });

    setTitle("");
    setDescription("");
    setLoading(false);
    getItems();
  };

  // ✅ FIXED UPDATE FUNCTION
  const updateItem = async (id) => {
    try {
      if (!editText) return;

      setLoading(true);

      const current = items.find(i => i.id === id);

      await api.put(`/items/${id}`, {
        title: editText,
        description: editDesc,
        status: current.status
      });

      setEditingId(null);
      setEditText("");
      setEditDesc("");

      await getItems();

    } catch (err) {
      console.error(err);
      alert("Update failed");
    }

    setLoading(false);
  };

  const updateStatus = async (id, status) => {
    const current = items.find(i => i.id === id);

    await api.put(`/items/${id}`, {
      title: current.title,
      description: current.description,
      status
    });

    getItems();
  };

  const deleteItem = async (id) => {
    const confirmDelete = window.confirm("Are you sure to delete this item?");
    if (!confirmDelete) return;

    await api.delete(`/items/${id}`);
    getItems();
  };

  const exportCSV = () => {
    const csvData = items.map(i => `${i.title},${i.description || ""}`).join("\n");
    const blob = new Blob([csvData], { type: "text/csv" });

    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "tasks.csv";
    a.click();
  };

  const paginatedItems = items
    .filter(i => i.title.toLowerCase().includes(search.toLowerCase()))
    .slice((page - 1) * itemsPerPage, page * itemsPerPage);

  return (
    <div className={`min-h-screen ${themeClasses.background}`}>

      {/* Navbar */}
      <div className={`flex justify-between items-center px-6 py-4 ${themeClasses.navbar}`}>
        <h1 className="text-lg font-semibold">Task Manager</h1>

        <div className="flex items-center gap-3">

          {/* Theme Toggle */}
          <button
            onClick={() => {
              const newMode = !dark;
              setDark(newMode);
              localStorage.setItem("dark", newMode);
            }}
            className={`p-2 rounded-full ${
              dark ? "bg-yellow-400 text-black" : "bg-indigo-500 text-white"
            }`}
          >
            {dark ? <FaSun size={16} /> : <FaMoon size={16} />}
          </button>

          <span>{profile?.name || "User"}</span>

          <button
            onClick={() => navigate("/profile")}
            className="bg-indigo-500 text-white px-3 py-1 rounded"
          >
            Profile
          </button>

          <button
            onClick={() => {
              localStorage.removeItem("token");
              navigate("/");
            }}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="p-6">

        {/* Header */}
        <div className="flex justify-between mb-6">
          <h1 className="text-3xl font-bold">Dashboard</h1>

          <button
            onClick={exportCSV}
            className="bg-indigo-600 text-white px-4 py-2 rounded"
          >
            Export CSV
          </button>
        </div>

        {/* Search */}
        <input
          placeholder="Search tasks..."
          onChange={(e) => setSearch(e.target.value)}
          className={`w-full p-2 rounded mb-4 border ${themeClasses.input}`}
        />

        {/* Add Task */}
        <div
          className={`p-4 rounded mb-6 cursor-pointer ${themeClasses.panel}`}
          onClick={() => !showForm && setShowForm(true)}
        >
          {!showForm ? (
            <div className="text-center text-gray-400 h-20 flex items-center justify-center">
              + Add New Task
            </div>
          ) : (
            <div onClick={(e) => e.stopPropagation()}>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={`w-full p-2 mb-2 border ${themeClasses.input}`}
                placeholder="Title"
              />

              <input
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className={`w-full p-2 mb-2 border ${themeClasses.input}`}
                placeholder="Description"
              />

              <button
                onClick={() => {
                  addItem();
                  setShowForm(false);
                }}
                className="w-full bg-green-600 text-white py-2 rounded"
              >
                Save
              </button>
            </div>
          )}
        </div>

        {/* Task List */}
        <div className={`${themeClasses.panel} p-4 rounded`}>

          {paginatedItems.map(item => (
            <div key={item.id} className="flex justify-between py-3 border-b">

              {editingId === item.id ? (
                <div className="w-full mr-4" onClick={(e) => e.stopPropagation()}>
                  <input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className={`w-full mb-2 p-2 border ${themeClasses.input}`}
                  />

                  <input
                    value={editDesc}
                    onChange={(e) => setEditDesc(e.target.value)}
                    className={`w-full mb-2 p-2 border ${themeClasses.input}`}
                  />

                  <button
                    onClick={() => updateItem(item.id)}
                    className="bg-green-600 text-white px-3 py-1 rounded"
                  >
                    Save
                  </button>
                </div>
              ) : (
                <div>
                  <p>{item.title}</p>
                  <p className="text-sm text-gray-400">{item.description}</p>
                </div>
              )}

              <div className="flex gap-2">

                {/* ✅ EDIT BUTTON UPDATED COLOR */}
                <button
                  onClick={() => {
                    setEditingId(item.id);
                    setEditText(item.title);
                    setEditDesc(item.description || "");
                  }}
                  className="bg-indigo-500 text-white px-2 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteItem(item.id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>

              </div>
            </div>
          ))}

        </div>

      </div>
    </div>
  );
}