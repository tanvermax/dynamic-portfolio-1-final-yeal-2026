// import { useEffect, useState } from "react";
// import axiosInstance from "../../api/axiosInstance";
// import { Mail, MailOpen, Trash2, Loader2, User, Building2 } from "lucide-react";

// const ManageMessages = () => {
//   const [messages, setMessages] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const loadMessages = async () => {
//     setLoading(true);
//     try {
//       const res = await axiosInstance.get("/messages");
//       setMessages(res.data?.data || []);
//     } catch (err) {
//       setError("Failed to load messages. " + (err?.response?.data?.message || err.message));
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadMessages();
//   }, []);

//   const handleMarkRead = async (id) => {
//     try {
//       await axiosInstance.patch(`/messages/${id}/read`);
//       // লোকাল স্টেট আপডেট করা
//       setMessages((prev) =>
//         prev.map((msg) => (msg._id === id ? { ...msg, isRead: true } : msg))
//       );
//     } catch (err) {
//       alert("Failed to mark as read");
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!confirm("Are you sure you want to delete this message?")) return;
//     try {
//       await axiosInstance.delete(`/messages/${id}`);
//       setMessages((prev) => prev.filter((msg) => msg._id !== id));
//     } catch (err) {
//       alert("Failed to delete message");
//     }
//   };

//   return (
//     <div className="space-y-6">
//       <div className="border-b border-[#30363d] pb-4 flex justify-between items-end">
//         <div>
//           <h1 className="text-2xl font-bold text-white flex items-center gap-2">
//             <Mail className="text-emerald-400" /> Message Inbox
//           </h1>
//           <p className="text-xs text-gray-400 font-mono mt-1">
//             Read and manage inquiries from visitors
//           </p>
//         </div>
//         <div className="text-xs text-gray-400 font-mono bg-gray-900 border border-gray-800 px-3 py-1.5 rounded-lg">
//           Total: {messages.length} | Unread: {messages.filter((m) => !m.isRead).length}
//         </div>
//       </div>

//       {error && (
//         <div className="text-xs bg-red-950/40 border border-red-800/50 rounded-md px-3 py-2 text-red-300">
//           {error}
//         </div>
//       )}

//       {loading ? (
//         <div className="flex justify-center py-10">
//           <Loader2 className="animate-spin text-emerald-400" size={28} />
//         </div>
//       ) : messages.length === 0 ? (
//         <div className="text-center py-20 bg-gray-900/40 border border-gray-800 rounded-xl">
//           <MailOpen size={40} className="mx-auto text-gray-600 mb-3" />
//           <p className="text-gray-400 text-sm">Your inbox is empty.</p>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 gap-4">
//           {messages.map((msg) => (
//             <div
//               key={msg._id}
//               className={`p-5 rounded-xl border transition-all duration-300 ${
//                 msg.isRead
//                   ? "bg-gray-900 border-gray-800"
//                   : "bg-amber-950/20 border-amber-800/50 shadow-[0_0_15px_rgba(245,158,11,0.1)]"
//               }`}
//             >
//               <div className="flex flex-col md:flex-row justify-between items-start gap-4">
//                 {/* Left Side: Info */}
//                 <div className="flex-1 space-y-2">
//                   <div className="flex items-center gap-2">
//                     <h3 className="text-lg font-bold text-white flex items-center gap-2">
//                       {msg.name}
//                       {!msg.isRead && (
//                         <span className="text-[10px] bg-amber-500 text-black px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
//                           New
//                         </span>
//                       )}
//                     </h3>
//                   </div>

//                   <div className="flex flex-wrap gap-4 text-xs text-gray-400 font-mono">
//                     <span className="flex items-center gap-1">
//                       <Mail size={12} /> {msg.email}
//                     </span>
//                     {msg.affiliation && (
//                       <span className="flex items-center gap-1">
//                         <Building2 size={12} /> {msg.affiliation}
//                       </span>
//                     )}
//                   </div>

//                   <div className="mt-3 bg-black/20 p-3 rounded-lg border border-gray-800/50 text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">
//                     {msg.message}
//                   </div>
//                 </div>

//                 {/* Right Side: Actions & Date */}
//                 <div className="flex md:flex-col items-center md:items-end justify-between w-full md:w-auto gap-3 min-w-[120px]">
//                   <span className="text-[10px] text-gray-500 font-mono">
//                     {new Date(msg.createdAt).toLocaleDateString("en-GB", {
//                       day: "numeric", month: "short", year: "numeric",
//                       hour: "2-digit", minute: "2-digit"
//                     })}
//                   </span>

//                   <div className="flex gap-2">
//                     {!msg.isRead && (
//                       <button
//                         onClick={() => handleMarkRead(msg._id)}
//                         className="text-xs bg-emerald-900/40 hover:bg-emerald-800/60 text-emerald-300 px-3 py-1.5 rounded-md flex items-center gap-1 transition"
//                       >
//                         <MailOpen size={12} /> Read
//                       </button>
//                     )}
//                     <button
//                       onClick={() => handleDelete(msg._id)}
//                       className="text-xs bg-red-900/40 hover:bg-red-800/60 text-red-300 px-3 py-1.5 rounded-md flex items-center gap-1 transition"
//                     >
//                       <Trash2 size={12} /> Delete
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default ManageMessages;


import { Link } from 'react-router';

export default function ManageMessages() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold">Welcome to ManageMessages</h1>
      <div className="mt-8 flex gap-4">
        <Link to="/" className="text-blue-500 hover:underline hover:text-blue-600 transition-colors">
          Back to Home
        </Link>
      </div>
    </div>
  );
}