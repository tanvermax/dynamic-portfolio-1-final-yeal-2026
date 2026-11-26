import React, { useState } from "react";
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaPaperPlane,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import useCollection from "../../hooks/useCollection";
import axiosInstance from "../../api/axiosInstance";

const Contact = () => {
  const { data: contact, loading, error } = useCollection("/contact");
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    affiliation: "",
    email: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitMsg, setSubmitMsg] = useState({ type: "", text: "" });

  const handleChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitMsg({ type: "", text: "" });

    try {
      await axiosInstance.post("/messages", form);
      setSubmitMsg({
        type: "success",
        text: "✅ Message sent successfully! I'll get back to you soon.",
      });
      setForm({ name: "", affiliation: "", email: "", message: "" });
    } catch (err) {
      setSubmitMsg({
        type: "error",
        text: "❌ " + (err?.response?.data?.message || "Failed to send message."),
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="text-center text-emerald-400 py-10">Loading contact info...</div>;
  if (error) return <div className="text-center text-red-400 py-10">Error: {error}</div>;

  return (
    <div className="py-8 px-4 max-w-5xl mx-auto text-gray-300">
      {/* Header */}
      <div className="text-center mb-10 border-b border-gray-800 pb-4">
        <span className="text-emerald-400 text-xs font-mono uppercase tracking-widest">
          Academic & Professional Outreach
        </span>
        <h2 className="text-2xl md:text-3xl font-bold text-white mt-1">
          Get In Touch
        </h2>
        <p className="text-gray-400 text-sm mt-2 max-w-xl mx-auto">
          {contact?.headerSubtitle || "Open to research collaborations and technical inquiries."}
        </p>
      </div>

      {/* Info Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {contact?.email && (
          <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl text-center hover:border-emerald-500/50 transition">
            <FaEnvelope className="text-emerald-400 text-3xl mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white">Email Address</h3>
            <p className="text-gray-400 text-sm mt-1">{contact.email}</p>
          </div>
        )}
        {contact?.location && (
          <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl text-center hover:border-emerald-500/50 transition">
            <FaMapMarkerAlt className="text-emerald-400 text-3xl mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white">Location</h3>
            <p className="text-gray-400 text-sm mt-1">{contact.location}</p>
          </div>
        )}
        {(contact?.github || contact?.linkedin) && (
          <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl text-center hover:border-emerald-500/50 transition">
            <div className="flex justify-center gap-4 text-emerald-400 text-3xl mb-3">
              {contact.linkedin && <FaLinkedin />}
              {contact.github && <FaGithub />}
            </div>
            <h3 className="text-lg font-bold text-white">Profiles</h3>
            <div className="flex justify-center gap-3 text-xs mt-3">
              {contact.github && <a href={contact.github} target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">GitHub</a>}
              {contact.linkedin && <a href={contact.linkedin} target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">LinkedIn</a>}
            </div>
          </div>
        )}
      </div>

      {/* Message Form (এখন চালু করা হলো) */}
      <div className="bg-gray-900 border border-gray-800 p-6 md:p-8 rounded-xl max-w-2xl mx-auto">
        <h3 className="text-xl font-bold text-white mb-6 text-center">
          Send a Message
        </h3>

        {submitMsg.text && (
          <div className={`text-xs rounded-md px-3 py-2 mb-4 border ${
              submitMsg.type === "error"
                ? "bg-red-950/40 border-red-800/50 text-red-300"
                : "bg-emerald-950/40 border-emerald-800/50 text-emerald-300"
            }`}
          >
            {submitMsg.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name *"
              value={form.name}
              onChange={handleChange}
              required
              className="p-3 w-full bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
            />
            <input
              type="text"
              name="affiliation"
              placeholder="Affiliation / Organization"
              value={form.affiliation}
              onChange={handleChange}
              className="p-3 w-full bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>
          <input
            type="email"
            name="email"
            placeholder="Your Email Address *"
            value={form.email}
            onChange={handleChange}
            required
            className="p-3 w-full bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
          />
          <textarea
            name="message"
            placeholder="Message / Inquiry details... *"
            value={form.message}
            onChange={handleChange}
            required
            rows="4"
            className="p-3 w-full bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
          />

          <button
            type="submit"
            disabled={submitting}
            className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition text-sm"
          >
            <FaPaperPlane />
            {submitting ? "Sending..." : "Submit Inquiry"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;