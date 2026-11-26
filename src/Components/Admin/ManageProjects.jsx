// import { useEffect, useState } from "react";
// import axiosInstance from "../../api/axiosInstance";
// import { Plus, Trash2, Save, X, Loader2, Pencil } from "lucide-react";

// const emptyForm = {
//   name: "",
//   image: "",
//   techStack: "",
//   description: "",
//   liveLink: "",
//   github: "",
//   challenges: "",
//   improvements: "",
//   order: 0,
// };

// const fields = [
//   { name: "name", label: "Project Name *", required: true },
//   { name: "image", label: "Image URL" },
//   { name: "techStack", label: "Tech Stack (comma separated)" },
//   { name: "liveLink", label: "Live Demo URL" },
//   { name: "github", label: "GitHub URL" },
// ];

// const ManageProjects = () => {
//   const [items, setItems] = useState([]);
//   const [form, setForm] = useState(emptyForm);
//   const [editingId, setEditingId] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [message, setMessage] = useState({ type: "", text: "" });

//   const load = async () => {
//     setLoading(true);
//     try {
//       const res = await axiosInstance.get("/projects");
//       setItems(res.data?.data || []);
//     } catch (err) {
//       setMessage({
//         type: "error",
//         text: "Load failed: " + (err?.response?.data?.message || err.message),
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     load();
//   }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSaving(true);
//     setMessage({ type: "", text: "" });
//     try {
//       if (editingId) {
//         await axiosInstance.patch(`/projects/${editingId}`, form);
//       } else {
//         await axiosInstance.post("/projects", form);
//       }
//       setForm(emptyForm);
//       setEditingId(null);
//       await load();
//       setMessage({ type: "success", text: "✅ Saved" });
//     } catch (err) {
//       setMessage({
//         type: "error",
//         text: "❌ " + (err?.response?.data?.message || err.message),
//       });
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleEdit = (item) => {
//     setForm({
//       name: item.name || "",
//       image: item.image || "",
//       techStack: item.techStack || "",
//       description: item.description || "",
//       liveLink: item.liveLink || "",
//       github: item.github || "",
//       challenges: item.challenges || "",
//       improvements: item.improvements || "",
//       order: item.order || 0,
//     });
//     setEditingId(item._id);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const handleDelete = async (id) => {
//     if (!confirm("Delete this project?")) return;
//     try {
//       await axiosInstance.delete(`/projects/${id}`);
//       await load();
//       setMessage({ type: "success", text: "🗑 Deleted" });
//     } catch (err) {
//       setMessage({
//         type: "error",
//         text: "❌ " + (err?.response?.data?.message || err.message),
//       });
//     }
//   };

//   const handleCancel = () => {
//     setForm(emptyForm);
//     setEditingId(null);
//   };

//   return (
//     <div className="space-y-6">
//       <div className="border-b border-[#30363d] pb-4">
//         <h1 className="text-2xl font-bold text-white">Manage Projects</h1>
//         <p className="text-xs text-gray-400 font-mono mt-1">
//           Add, edit or delete projects
//         </p>
//       </div>

//       {message.text && (
//         <div
//           className={`text-xs rounded-md px-3 py-2 border ${
//             message.type === "error"
//               ? "bg-red-950/40 border-red-800/50 text-red-300"
//               : "bg-emerald-950/40 border-emerald-800/50 text-emerald-300"
//           }`}
//         >
//           {message.text}
//         </div>
//       )}

//       {/* FORM */}
//       <form
//         onSubmit={handleSubmit}
//         className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-4 max-w-3xl"
//       >
//         {fields.map(({ name, label, required }) => (
//           <div key={name}>
//             <label className="block text-xs text-gray-400 font-mono mb-1.5 uppercase tracking-wider">
//               {label}
//             </label>
//             <input
//               type="text"
//               value={form[name] || ""}
//               onChange={(e) => setForm({ ...form, [name]: e.target.value })}
//               required={required}
//               className="p-3 w-full bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
//             />
//           </div>
//         ))}

//         <div>
//           <label className="block text-xs text-gray-400 font-mono mb-1.5 uppercase tracking-wider">
//             Description
//           </label>
//           <textarea
//             value={form.description}
//             onChange={(e) =>
//               setForm({ ...form, description: e.target.value })
//             }
//             rows={3}
//             className="p-3 w-full bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
//           />
//         </div>

//         <div>
//           <label className="block text-xs text-gray-400 font-mono mb-1.5 uppercase tracking-wider">
//             Challenges
//           </label>
//           <textarea
//             value={form.challenges}
//             onChange={(e) =>
//               setForm({ ...form, challenges: e.target.value })
//             }
//             rows={2}
//             className="p-3 w-full bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
//           />
//         </div>

//         <div>
//           <label className="block text-xs text-gray-400 font-mono mb-1.5 uppercase tracking-wider">
//             Improvements
//           </label>
//           <textarea
//             value={form.improvements}
//             onChange={(e) =>
//               setForm({ ...form, improvements: e.target.value })
//             }
//             rows={2}
//             className="p-3 w-full bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
//           />
//         </div>

//         <input
//           type="number"
//           placeholder="Order"
//           value={form.order}
//           onChange={(e) =>
//             setForm({ ...form, order: Number(e.target.value) || 0 })
//           }
//           className="p-3 w-full bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
//         />

//         <div className="flex gap-2">
//           <button
//             type="submit"
//             disabled={saving}
//             className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2 px-5 rounded-lg text-sm disabled:opacity-60"
//           >
//             {saving ? (
//               <Loader2 size={14} className="animate-spin" />
//             ) : editingId ? (
//               <Save size={14} />
//             ) : (
//               <Plus size={14} />
//             )}
//             {editingId ? "Update" : "Add Project"}
//           </button>
//           {editingId && (
//             <button
//               type="button"
//               onClick={handleCancel}
//               className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 text-white py-2 px-4 rounded-lg text-sm"
//             >
//               <X size={14} /> Cancel
//             </button>
//           )}
//         </div>
//       </form>

//       {/* LIST */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//         {loading ? (
//           <p className="text-emerald-400 font-mono text-sm">Loading...</p>
//         ) : items.length === 0 ? (
//           <p className="text-gray-500 text-sm">No projects yet.</p>
//         ) : (
//           items.map((item) => (
//             <div
//               key={item._id}
//               className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden"
//             >
//               {item.image && (
//                 <img
//                   src={item.image}
//                   alt={item.name}
//                   className="w-full h-32 object-cover"
//                 />
//               )}
//               <div className="p-4">
//                 <h4 className="text-white font-semibold">{item.name}</h4>
//                 <p className="text-xs text-emerald-400 font-mono mt-1">
//                   {item.techStack}
//                 </p>
//                 <div className="flex gap-2 mt-3">
//                   <button
//                     onClick={() => handleEdit(item)}
//                     className="text-xs bg-gray-800 hover:bg-gray-700 text-gray-200 px-3 py-1 rounded flex items-center gap-1"
//                   >
//                     <Pencil size={10} /> Edit
//                   </button>
//                   <button
//                     onClick={() => handleDelete(item._id)}
//                     className="text-xs bg-red-900/40 hover:bg-red-800/60 text-red-300 px-2 py-1 rounded"
//                   >
//                     <Trash2 size={12} />
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// };

// export default ManageProjects;


import { Link } from 'react-router';

export default function ManageProjects() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold">Welcome to ManageProjects</h1>
      <div className="mt-8 flex gap-4">
        <Link to="/" className="text-blue-500 hover:underline hover:text-blue-600 transition-colors">
          Back to Home
        </Link>
      </div>
    </div>
  );
}