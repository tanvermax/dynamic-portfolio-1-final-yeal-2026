import { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import { Plus, Trash2, Save, X } from "lucide-react";
import { iconOptions } from "../../utils/iconMap";

const emptySkill = { name: "", category: "", icon: "react" };

const ManageSkills = () => {
  const [skills, setSkills] = useState([]);
  const [form, setForm] = useState(emptySkill);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  // ---------- LOAD ----------
  const load = async () => {
    setLoading(true);
    try {
      const res = await axiosInstance.get("/skills");
      setSkills(res.data?.data || []);
    } catch (err) {
      setMessage("Load failed: " + (err?.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const resetForm = () => {
    setForm(emptySkill);
    setEditingId(null);
  };

  // ---------- CREATE / UPDATE ----------
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    try {
      if (editingId) {
        await axiosInstance.patch(`/skills/${editingId}`, form);
      } else {
        await axiosInstance.post("/skills", form);
      }
      resetForm();
      await load();
      setMessage("✅ Saved");
    } catch (err) {
      setMessage("❌ " + (err?.response?.data?.message || err.message));
    } finally {
      setSaving(false);
    }
  };

  // ---------- EDIT (form এ load) ----------
  const handleEdit = (skill) => {
    setForm({ name: skill.name, category: skill.category, icon: skill.icon });
    setEditingId(skill._id);
  };

  // ---------- DELETE ----------
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this skill?")) return;
    try {
      await axiosInstance.delete(`/skills/${id}`);
      await load();
      setMessage("🗑 Deleted");
    } catch (err) {
      setMessage("❌ " + (err?.response?.data?.message || err.message));
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-[#30363d] pb-4">
        <h1 className="text-2xl font-bold text-white">Manage Skills</h1>
        <p className="text-xs text-gray-400 font-mono mt-1">
          Add, edit or delete skills
        </p>
      </div>

      {message && (
        <div className="text-xs bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-gray-200">
          {message}
        </div>
      )}

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-4 max-w-2xl"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input
            type="text"
            placeholder="Skill Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
            className="p-3 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
          />
          <input
            type="text"
            placeholder="Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            required
            className="p-3 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
          />
          <select
            value={form.icon}
            onChange={(e) => setForm({ ...form, icon: e.target.value })}
            className="p-3 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
          >
            {iconOptions.map((key) => (
              <option key={key} value={key}>
                {key}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2 px-5 rounded-lg text-sm transition disabled:opacity-60"
          >
            {editingId ? <Save size={14} /> : <Plus size={14} />}
            {editingId ? "Update" : "Add Skill"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 text-white py-2 px-4 rounded-lg text-sm"
            >
              <X size={14} /> Cancel
            </button>
          )}
        </div>
      </form>

      {/* LIST WITH EDIT + DELETE */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading ? (
          <p className="text-emerald-400 font-mono text-sm">Loading...</p>
        ) : skills.length === 0 ? (
          <p className="text-gray-500 text-sm">No skills yet. Add one above.</p>
        ) : (
          skills.map((skill) => (
            <div
              key={skill._id}
              className="bg-gray-900 border border-gray-800 rounded-lg p-4 flex justify-between items-start"
            >
              <div>
                <h4 className="text-white font-semibold">{skill.name}</h4>
                <p className="text-xs text-gray-400 font-mono">
                  {skill.category}
                </p>
                <p className="text-[10px] text-emerald-400 mt-1">
                  icon: {skill.icon}
                </p>
              </div>
              <div className="flex gap-2">
                {/* EDIT BUTTON */}
                <button
                  onClick={() => handleEdit(skill)}
                  className="text-xs bg-gray-800 hover:bg-gray-700 text-gray-200 px-3 py-1 rounded"
                >
                  Edit
                </button>
                {/* DELETE BUTTON */}
                <button
                  onClick={() => handleDelete(skill._id)}
                  className="text-xs bg-red-900/40 hover:bg-red-800/60 text-red-300 px-2 py-1 rounded"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ManageSkills;