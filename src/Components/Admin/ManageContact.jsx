// import { useEffect, useState } from "react";
// import axiosInstance from "../../api/axiosInstance";
// import { Save, Loader2 } from "lucide-react";

// const fields = [
//   { name: "email", label: "Email", type: "text" },
//   { name: "location", label: "Location", type: "text" },
//   { name: "timezone", label: "Timezone", type: "text" },
//   { name: "github", label: "GitHub URL", type: "text" },
//   { name: "linkedin", label: "LinkedIn URL", type: "text" },
//   { name: "headerSubtitle", label: "Header Subtitle", type: "textarea" },
// ];

// const ManageContact = () => {
//   const [form, setForm] = useState({});
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [message, setMessage] = useState({ type: "", text: "" });

//   useEffect(() => {
//     (async () => {
//       try {
//         const res = await axiosInstance.get("/contact");
//         setForm(res.data?.data || {});
//       } catch (err) {
//         setMessage({
//           type: "error",
//           text: "Load failed: " + (err?.response?.data?.message || err.message),
//         });
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, []);

//   const handleChange = (e) =>
//     setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSaving(true);
//     setMessage({ type: "", text: "" });
//     try {
//       await axiosInstance.patch("/contact", form);
//       setMessage({ type: "success", text: "✅ Saved successfully" });
//     } catch (err) {
//       setMessage({
//         type: "error",
//         text: "❌ " + (err?.response?.data?.message || err.message),
//       });
//     } finally {
//       setSaving(false);
//     }
//   };

//   if (loading)
//     return <p className="text-emerald-400 font-mono text-sm">Loading...</p>;

//   return (
//     <div className="space-y-6">
//       <div className="border-b border-[#30363d] pb-4">
//         <h1 className="text-2xl font-bold text-white">Manage Contact</h1>
//         <p className="text-xs text-gray-400 font-mono mt-1">
//           Email, location and social links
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

//       <form onSubmit={handleSubmit} className="space-y-4 max-w-3xl">
//         {fields.map(({ name, label, type }) => (
//           <div key={name}>
//             <label className="block text-xs text-gray-400 font-mono mb-1.5 uppercase tracking-wider">
//               {label}
//             </label>
//             {type === "textarea" ? (
//               <textarea
//                 name={name}
//                 value={form[name] || ""}
//                 onChange={handleChange}
//                 rows={3}
//                 className="p-3 w-full bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
//               />
//             ) : (
//               <input
//                 type="text"
//                 name={name}
//                 value={form[name] || ""}
//                 onChange={handleChange}
//                 className="p-3 w-full bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
//               />
//             )}
//           </div>
//         ))}

//         <button
//           type="submit"
//           disabled={saving}
//           className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2.5 px-6 rounded-lg text-sm disabled:opacity-60"
//         >
//           {saving ? (
//             <Loader2 size={16} className="animate-spin" />
//           ) : (
//             <Save size={16} />
//           )}
//           {saving ? "Saving..." : "Save Changes"}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default ManageContact;

import { Link } from 'react-router';

export default function ManageContact() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold">Welcome to ManageContact</h1>
      <div className="mt-8 flex gap-4">
        <Link to="/" className="text-blue-500 hover:underline hover:text-blue-600 transition-colors">
          Back to Home
        </Link>
      </div>
    </div>
  );
}