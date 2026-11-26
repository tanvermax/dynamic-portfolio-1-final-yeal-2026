// import { useEffect, useState } from "react";
// import axiosInstance from "../../api/axiosInstance";
// import { Plus, Trash2, Save, X } from "lucide-react";

// const emptyEdu = { degree: "", institution: "", status: "", detail: "" };

// const ManageEducation = () => {
//   const [items, setItems] = useState([]);
//   const [form, setForm] = useState(emptyEdu);
//   const [editingId, setEditingId] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [message, setMessage] = useState("");

//   const load = async () => {
//     setLoading(true);
//     try {
//       const res = await axiosInstance.get("/education");
//       setItems(res.data?.data || []);
//     } catch (err) {
//       setMessage("Load failed: " + (err?.response?.data?.message || err.message));
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => { load(); }, []);

//   const resetForm = () => { setForm(emptyEdu); setEditingId(null); };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSaving(true);
//     try {
//       if (editingId) await axiosInstance.patch(`/education/${editingId}`, form);
//       else await axiosInstance.post("/education", form);
//       resetForm();
//       await load();
//       setMessage("✅ Saved");
//     } catch (err) {
//       setMessage("❌ " + (err?.response?.data?.message || err.message));
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleEdit = (item) => {
//     setForm({
//       degree: item.degree, institution: item.institution,
//       status: item.status, detail: item.detail,
//     });
//     setEditingId(item._id);
//   };

//   const handleDelete = async (id) => {
//     if (!confirm("Delete this entry?")) return;
//     try {
//       await axiosInstance.delete(`/education/${id}`);
//       await load();
//     } catch (err) {
//       setMessage("❌ " + (err?.response?.data?.message || err.message));
//     }
//   };

//   return (
//     <div className="space-y-6">
//       <div className="border-b border-[#30363d] pb-4">
//         <h1 className="text-2xl font-bold text-white">Manage Education</h1>
//         <p className="text-xs text-gray-400 font-mono mt-1">Your academic background</p>
//       </div>

//       {message && (
//         <div className="text-xs bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-gray-200">
//           {message}
//         </div>
//       )}

//       <form onSubmit={handleSubmit} className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-4 max-w-2xl">
//         <input
//           type="text" placeholder="Degree" value={form.degree}
//           onChange={(e) => setForm({ ...form, degree: e.target.value })} required
//           className="p-3 w-full bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
//         />
//         <input
//           type="text" placeholder="Institution" value={form.institution}
//           onChange={(e) => setForm({ ...form, institution: e.target.value })} required
//           className="p-3 w-full bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
//         />
//         <input
//           type="text" placeholder="Status (e.g. Final Year)" value={form.status}
//           onChange={(e) => setForm({ ...form, status: e.target.value })}
//           className="p-3 w-full bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
//         />
//         <textarea
//           placeholder="Detail" value={form.detail} rows={3}
//           onChange={(e) => setForm({ ...form, detail: e.target.value })}
//           className="p-3 w-full bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
//         />
//         <div className="flex gap-2">
//           <button
//             type="submit" disabled={saving}
//             className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2 px-5 rounded-lg text-sm disabled:opacity-60"
//           >
//             {editingId ? <Save size={14} /> : <Plus size={14} />}
//             {editingId ? "Update" : "Add"}
//           </button>
//           {editingId && (
//             <button type="button" onClick={resetForm} className="flex items-center gap-2 bg-gray-700 text-white py-2 px-4 rounded-lg text-sm">
//               <X size={14} /> Cancel
//             </button>
//           )}
//         </div>
//       </form>

//       <div className="space-y-3">
//         {loading ? (
//           <p className="text-emerald-400 font-mono text-sm">Loading...</p>
//         ) : items.length === 0 ? (
//           <p className="text-gray-500 text-sm">No entries yet.</p>
//         ) : (
//           items.map((item) => (
//             <div key={item._id} className="bg-gray-900 border border-gray-800 rounded-lg p-4 flex justify-between items-start">
//               <div>
//                 <h4 className="text-white font-semibold">{item.degree}</h4>
//                 <p className="text-xs text-gray-400">{item.institution} · {item.status}</p>
//               </div>
//               <div className="flex gap-2">
//                 <button onClick={() => handleEdit(item)} className="text-xs bg-gray-800 hover:bg-gray-700 text-gray-200 px-3 py-1 rounded">Edit</button>
//                 <button onClick={() => handleDelete(item._id)} className="text-xs bg-red-900/40 hover:bg-red-800/60 text-red-300 px-2 py-1 rounded">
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

// export default ManageEducation;

import { Link } from 'react-router';

export default function ManageEducation() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold">Welcome to ManageEducation</h1>
      <div className="mt-8 flex gap-4">
        <Link to="/" className="text-blue-500 hover:underline hover:text-blue-600 transition-colors">
          Back to Home
        </Link>
      </div>
    </div>
  );
}