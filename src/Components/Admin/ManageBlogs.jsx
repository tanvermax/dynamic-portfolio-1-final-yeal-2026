// import { useEffect, useState } from "react";
// import axiosInstance from "../../api/axiosInstance";
// import { Plus, Trash2, Save, X, Loader2, Pencil } from "lucide-react";

// const emptyForm = {
//   title: "",
//   description: "",
//   date: "",
//   category: "",
//   author: "",
//   link: "",
//   order: 0,
// };

// const ManageBlogs = () => {
//   const [items, setItems] = useState([]);
//   const [form, setForm] = useState(emptyForm);
//   const [editingId, setEditingId] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [message, setMessage] = useState({ type: "", text: "" });

//   const load = async () => {
//     setLoading(true);
//     try {
//       const res = await axiosInstance.get("/blogs");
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
//         await axiosInstance.patch(`/blogs/${editingId}`, form);
//       } else {
//         await axiosInstance.post("/blogs", form);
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
//       title: item.title || "",
//       description: item.description || "",
//       date: item.date || "",
//       category: item.category || "",
//       author: item.author || "",
//       link: item.link || "",
//       order: item.order || 0,
//     });
//     setEditingId(item._id);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const handleDelete = async (id) => {
//     if (!confirm("Delete this blog post?")) return;
//     try {
//       await axiosInstance.delete(`/blogs/${id}`);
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
//         <h1 className="text-2xl font-bold text-white">Manage Blogs</h1>
//         <p className="text-xs text-gray-400 font-mono mt-1">
//           Add, edit or delete blog posts / articles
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
//         <input
//           type="text"
//           placeholder="Title *"
//           value={form.title}
//           onChange={(e) => setForm({ ...form, title: e.target.value })}
//           required
//           className="p-3 w-full bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
//         />

//         <textarea
//           placeholder="Description"
//           value={form.description}
//           onChange={(e) => setForm({ ...form, description: e.target.value })}
//           rows={3}
//           className="p-3 w-full bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
//         />

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//           <input
//             type="text"
//             placeholder="Date (e.g. August 2025)"
//             value={form.date}
//             onChange={(e) => setForm({ ...form, date: e.target.value })}
//             className="p-3 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
//           />
//           <input
//             type="text"
//             placeholder="Category"
//             value={form.category}
//             onChange={(e) => setForm({ ...form, category: e.target.value })}
//             className="p-3 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
//           />
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//           <input
//             type="text"
//             placeholder="Author"
//             value={form.author}
//             onChange={(e) => setForm({ ...form, author: e.target.value })}
//             className="p-3 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
//           />
//           <input
//             type="text"
//             placeholder="External Link (optional)"
//             value={form.link}
//             onChange={(e) => setForm({ ...form, link: e.target.value })}
//             className="p-3 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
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
//             {editingId ? "Update" : "Add Blog"}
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
//           <p className="text-gray-500 text-sm">No blogs yet.</p>
//         ) : (
//           items.map((item) => (
//             <div
//               key={item._id}
//               className="bg-gray-900 border border-gray-800 rounded-lg p-4"
//             >
//               <p className="text-xs text-emerald-400 font-mono">
//                 {item.category}
//               </p>
//               <h4 className="text-white font-semibold mt-1">{item.title}</h4>
//               <p className="text-xs text-gray-400 mt-2 line-clamp-3">
//                 {item.description}
//               </p>
//               <p className="text-[10px] text-gray-500 mt-2">{item.date}</p>

//               <div className="flex gap-2 mt-3">
//                 <button
//                   onClick={() => handleEdit(item)}
//                   className="text-xs bg-gray-800 hover:bg-gray-700 text-gray-200 px-3 py-1 rounded flex items-center gap-1"
//                 >
//                   <Pencil size={10} /> Edit
//                 </button>
//                 <button
//                   onClick={() => handleDelete(item._id)}
//                   className="text-xs bg-red-900/40 hover:bg-red-800/60 text-red-300 px-2 py-1 rounded"
//                 >
//                   <Trash2 size={12} />
//                 </button>
//               </div>
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// };

// export default ManageBlogs;

import { Link } from 'react-router';

export default function ManageBlogs() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold">Welcome to ManageBlogs</h1>
      <div className="mt-8 flex gap-4">
        <Link to="/" className="text-blue-500 hover:underline hover:text-blue-600 transition-colors">
          Back to Home
        </Link>
      </div>
    </div>
  );
}