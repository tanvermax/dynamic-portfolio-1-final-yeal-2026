import { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import {
  Save,
  Loader2,
  Trash2,
  Image as ImageIcon,
  Eye,
  RotateCcw,
} from "lucide-react";

const initialForm = {
  greeting: "",
  name: "",
  title: "",
  description: "",
  cvLink: "",
  github: "",
  linkedin: "",
  image: "",
};

const fields = [
  {
    name: "greeting",
    label: "Greeting (small top text)",
    type: "text",
    placeholder: "Seeking Graduate Research Opportunities",
  },
  {
    name: "name",
    label: "Full Name",
    type: "text",
    placeholder: "Shafayet Hossain Tanveer",
  },
  {
    name: "title",
    label: "Job Title / Tagline",
    type: "text",
    placeholder: "Computer Science Graduate & Full-Stack Systems Engineer",
  },
  {
    name: "description",
    label: "Description",
    type: "textarea",
    placeholder: "Specializing in scalable MERN stack architectures...",
  },
  {
    name: "cvLink",
    label: "CV Download Link",
    type: "text",
    placeholder: "https://drive.google.com/...",
  },
  {
    name: "github",
    label: "GitHub URL",
    type: "text",
    placeholder: "https://github.com/username",
  },
  {
    name: "linkedin",
    label: "LinkedIn URL",
    type: "text",
    placeholder: "https://linkedin.com/in/username",
  },
  {
    name: "image",
    label: "Hero Image URL",
    type: "text",
    placeholder: "https://res.cloudinary.com/.../banner.png",
  },
];

const ManageHero = () => {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  // ---------- LOAD ----------
  const load = async () => {
    setLoading(true);
    try {
      const res = await axiosInstance.get("/hero");
      const data = res.data?.data || {};
      setForm({ ...initialForm, ...data });
    } catch (err) {
      setMessage({
        type: "error",
        text: "Load failed: " + (err?.response?.data?.message || err.message),
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  // ---------- SAVE (edit) ----------
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: "", text: "" });
    try {
      await axiosInstance.patch("/hero", form);
      setMessage({ type: "success", text: "✅ Saved successfully" });
    } catch (err) {
      setMessage({
        type: "error",
        text: "❌ " + (err?.response?.data?.message || err.message),
      });
    } finally {
      setSaving(false);
    }
  };

  // ---------- DELETE ----------
  const handleDelete = async () => {
    const ok = confirm(
      "⚠️ Are you sure you want to DELETE all Hero content?\n\nThis will empty every field. This action cannot be undone.",
    );
    if (!ok) return;

    setDeleting(true);
    setMessage({ type: "", text: "" });
    try {
      await axiosInstance.delete("/hero");
      setForm(initialForm);
      setMessage({ type: "success", text: "🗑 Hero content deleted" });
    } catch (err) {
      setMessage({
        type: "error",
        text: "❌ " + (err?.response?.data?.message || err.message),
      });
    } finally {
      setDeleting(false);
    }
  };

  // ---------- RESET FORM (not delete — শুধু form খালি করে) ----------
  const handleResetForm = () => {
    if (!confirm("Reset form fields (not saved yet). Continue?")) return;
    setForm(initialForm);
    setMessage({ type: "", text: "" });
  };

  if (loading)
    return (
      <p className="text-emerald-400 font-mono text-sm">Loading hero...</p>
    );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-[#30363d] pb-4 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Manage Hero Section
          </h1>
          <p className="text-xs text-gray-400 font-mono mt-1">
            Edit or delete the hero content shown on the home page
          </p>
        </div>

        {/* Delete Button */}
        <button
          type="button"
          onClick={handleDelete}
          disabled={deleting}
          className="flex items-center gap-2 bg-red-900/40 hover:bg-red-800/60 disabled:opacity-60 text-red-300 font-semibold py-2 px-4 rounded-lg text-xs transition border border-red-800/50"
        >
          {deleting ? (
            <Loader2 size={14} className="animate-spin" />
          ) : (
            <Trash2 size={14} />
          )}
          {deleting ? "Deleting..." : "Delete All Hero Content"}
        </button>
      </div>

      {/* Message */}
      {message.text && (
        <div
          className={`text-xs rounded-md px-3 py-2 border ${
            message.type === "error"
              ? "bg-red-950/40 border-red-800/50 text-red-300"
              : "bg-emerald-950/40 border-emerald-800/50 text-emerald-300"
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* FORM */}
        <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-4">
          {fields.map(({ name, label, type, placeholder }) => (
            <div key={name}>
              <label className="block text-xs text-gray-400 font-mono mb-1.5 uppercase tracking-wider">
                {label}
              </label>
              {type === "textarea" ? (
                <textarea
                  name={name}
                  value={form[name] || ""}
                  onChange={handleChange}
                  rows={4}
                  placeholder={placeholder}
                  className="p-3 w-full bg-gray-800 border border-gray-700 rounded-lg text-white text-sm placeholder-gray-500 focus:outline-none focus:border-emerald-500"
                />
              ) : (
                <input
                  type="text"
                  name={name}
                  value={form[name] || ""}
                  onChange={handleChange}
                  placeholder={placeholder}
                  className="p-3 w-full bg-gray-800 border border-gray-700 rounded-lg text-white text-sm placeholder-gray-500 focus:outline-none focus:border-emerald-500"
                />
              )}
            </div>
          ))}

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white font-semibold py-2.5 px-6 rounded-lg text-sm transition"
            >
              {saving ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Save size={16} />
              )}
              {saving ? "Saving..." : "Save Changes"}
            </button>

            <button
              type="button"
              onClick={handleResetForm}
              className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2.5 px-4 rounded-lg text-sm transition"
            >
              <RotateCcw size={14} /> Reset Form
            </button>
          </div>
        </form>

        {/* LIVE PREVIEW */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 h-fit lg:sticky lg:top-6">
          <div className="flex items-center gap-2 text-xs text-gray-400 font-mono mb-4 uppercase tracking-wider">
            <Eye size={14} /> Live Preview
          </div>

          {form.image ? (
            <img
              src={form.image}
              alt="Hero preview"
              className="w-full h-40 object-contain rounded-md mb-4 bg-gray-800"
              onError={(e) => (e.target.style.opacity = 0.3)}
            />
          ) : (
            <div className="w-full h-40 rounded-md mb-4 bg-gray-800 flex items-center justify-center text-gray-600 text-xs gap-2">
              <ImageIcon size={16} /> No image
            </div>
          )}

          <p className="text-emerald-400 font-mono text-[10px] uppercase tracking-widest">
            {form.greeting || "greeting..."}
          </p>
          <h2 className="text-lg font-bold text-white mt-1">
            {form.name || "Your Name"}
          </h2>
          <p className="text-xs text-gray-300 mt-1">
            {form.title || "Your job title"}
          </p>
          <p className="text-xs text-gray-500 mt-3 leading-relaxed line-clamp-4">
            {form.description || "Description goes here..."}
          </p>

          {/* Social preview */}
          <div className="mt-4 pt-4 border-t border-gray-800 flex gap-3 text-xs text-gray-500">
            {form.github && (
              <span className="text-emerald-400">GitHub ✓</span>
            )}
            {form.linkedin && (
              <span className="text-emerald-400">LinkedIn ✓</span>
            )}
            {form.cvLink && <span className="text-emerald-400">CV ✓</span>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageHero;