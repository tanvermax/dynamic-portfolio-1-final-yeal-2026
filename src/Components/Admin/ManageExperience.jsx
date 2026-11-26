// import { useEffect, useState } from "react";
// import axiosInstance from "../../api/axiosInstance";
// import { Plus, Trash2, Save, X, Loader2, Pencil } from "lucide-react";

// const emptyForm = {
//   title: "",
//   company: "",
//   duration: "",
//   bullets: [""], // bullet points
//   order: 0,
// };

// const ManageExperience = () => {
//   const [items, setItems] = useState([]);
//   const [form, setForm] = useState(emptyForm);
//   const [editingId, setEditingId] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [message, setMessage] = useState({ type: "", text: "" });

//   // ---------- LOAD ----------
//   const load = async () => {
//     setLoading(true);
//     try {
//       const res = await axiosInstance.get("/experience");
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

//   // ---------- BULLET HANDLERS ----------
//   const addBullet = () => setForm((p) => ({ ...p, bullets: [...p.bullets, ""] }));

//   const updateBullet = (i, val) =>
//     setForm((p) => {
//       const bullets = [...p.bullets];
//       bullets[i] = val;
//       return { ...p, bullets };
//     });

//   const removeBullet = (i) =>
//     setForm((p) => ({
//       ...p,
//       bullets: p.bullets.filter((_, idx) => idx !== i),
//     }));

//   // ---------- SAVE ----------
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSaving(true);
//     setMessage({ type: "", text: "" });

//     // empty bullets filter
//     const cleanForm = {
//       ...form,
//       bullets: form.bullets.filter((b) => b.trim() !== ""),
//     };

//     try {
//       if (editingId) {
//         await axiosInstance.patch(`/experience/${editingId}`, cleanForm);
//       } else {
//         await axiosInstance.post("/experience", cleanForm);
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

//   // ---------- EDIT ----------
//   const handleEdit = (item) => {
//     setForm({
//       title: item.title || "",
//       company: item.company || "",
//       duration: item.duration || "",
//       bullets: item.bullets?.length ? item.bullets : [""],
//       order: item.order || 0,
//     });
//     setEditingId(item._id);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   // ---------- DELETE ----------
//   const handleDelete = async (id) => {
//     if (!confirm("Delete this experience?")) return;
//     try {
//       await axiosInstance.delete(`/experience/${id}`);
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
//         <h1 className="text-2xl font-bold text-white">Manage Experience</h1>
//         <p className="text-xs text-gray-400 font-mono mt-1">
//           Add, edit or delete work experience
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
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//           <input
//             type="text"
//             placeholder="Job Title *"
//             value={form.title}
//             onChange={(e) => setForm({ ...form, title: e.target.value })}
//             required
//             className="p-3 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
//           />
//           <input
//             type="text"
//             placeholder="Company"
//             value={form.company}
//             onChange={(e) => setForm({ ...form, company: e.target.value })}
//             className="p-3 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
//           />
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//           <input
//             type="text"
//             placeholder="Duration (e.g. 2020 - Present)"
//             value={form.duration}
//             onChange={(e) => setForm({ ...form, duration: e.target.value })}
//             className="p-3 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
//           />
//           <input
//             type="number"
//             placeholder="Order (0, 1, 2...)"
//             value={form.order}
//             onChange={(e) =>
//               setForm({ ...form, order: Number(e.target.value) || 0 })
//             }
//             className="p-3 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
//           />
//         </div>

//         {/* Bullets */}
//         <div>
//           <div className="flex items-center justify-between mb-2">
//             <label className="text-xs text-gray-400 font-mono uppercase tracking-wider">
//               Bullet Points
//             </label>
//             <button
//               type="button"
//               onClick={addBullet}
//               className="text-xs text-emerald-400 hover:underline flex items-center gap-1"
//             >
//               <Plus size={12} /> Add Bullet
//             </button>
//           </div>
//           <div className="space-y-2">
//             {form.bullets.map((b, i) => (
//               <div key={i} className="flex gap-2">
//                 <input
//                   type="text"
//                   value={b}
//                   onChange={(e) => updateBullet(i, e.target.value)}
//                   placeholder={`Bullet ${i + 1}`}
//                   className="flex-1 p-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
//                 />
//                 {form.bullets.length > 1 && (
//                   <button
//                     type="button"
//                     onClick={() => removeBullet(i)}
//                     className="px-2 text-red-400 hover:bg-red-950/40 rounded"
//                   >
//                     <X size={14} />
//                   </button>
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>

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
//             {editingId ? "Update" : "Add Experience"}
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
//       <div className="space-y-3">
//         {loading ? (
//           <p className="text-emerald-400 font-mono text-sm">Loading...</p>
//         ) : items.length === 0 ? (
//           <p className="text-gray-500 text-sm">No experience yet. Add one above.</p>
//         ) : (
//           items.map((item) => (
//             <div
//               key={item._id}
//               className="bg-gray-900 border border-gray-800 rounded-lg p-4"
//             >
//               <div className="flex justify-between items-start mb-2">
//                 <div>
//                   <h4 className="text-white font-semibold">{item.title}</h4>
//                   <p className="text-xs text-gray-400">
//                     {item.company} · {item.duration}
//                   </p>
//                 </div>
//                 <div className="flex gap-2">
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
//               {item.bullets?.length > 0 && (
//                 <ul className="text-xs text-gray-400 list-disc pl-5 space-y-1">
//                   {item.bullets.map((b, i) => (
//                     <li key={i}>{b}</li>
//                   ))}
//                 </ul>
//               )}
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// };

// export default ManageExperience;

import { Link } from 'react-router';

export default function ManageExperience() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold">Welcome to ManageExperience</h1>
      <div className="mt-8 flex gap-4">
        <Link to="/" className="text-blue-500 hover:underline hover:text-blue-600 transition-colors">
          Back to Home
        </Link>
      </div>
    </div>
  );
}