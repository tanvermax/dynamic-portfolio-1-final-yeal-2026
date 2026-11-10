import React, { useState } from "react";
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaPaperPlane,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import useCollection from "../../hooks/useCollection";
import axiosInstance from "../../api/axiosInstance";

const Contact = () => {
  // Contact info (single doc)
  const { data: contact, loading, error } = useCollection("/contact");
  const navigate = useNavigate();

  // Form state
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
        text: "✅ Message sent! I'll get back to you soon.",
      });
      setForm({ name: "", affiliation: "", email: "", message: "" });
    } catch (err) {
      setSubmitMsg({
        type: "error",
        text:
          "❌ " +
          (err?.response?.data?.message ||
            "Failed to send message. Please try again."),
      });
    } finally {
      setSubmitting(false);
    }
  };

  // ---------- LOADING ----------
  if (loading) {
    return (
      <div className="py-8 px-4 max-w-5xl mx-auto text-emerald-400 font-mono text-sm">
        Loading contact info...
      </div>
    );
  }

  // ---------- ERROR ----------
  if (error) {
    return (
      <div className="py-8 px-4 max-w-5xl mx-auto text-red-400 text-sm">
        Error: {error}
      </div>
    );
  }

  // ---------- EMPTY STATE ----------
  if (!contact || (!contact.email && !contact.location)) {
    return (
      <div className="py-8 px-4 max-w-5xl mx-auto">
        <div className="text-center mb-10 border-b border-gray-800 pb-4">
          <span className="text-emerald-400 text-xs font-mono uppercase tracking-widest">
            Academic & Professional Outreach
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-white mt-1">
            Get In Touch
          </h2>
        </div>
        <div className="text-center py-12 bg-gray-900/40 border border-gray-800 rounded-xl">
          <p className="text-gray-400 text-sm mb-4">
            No contact information added yet.
          </p>
          <button
            onClick={() => navigate("/admin/contact")}
            className="text-xs bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-md font-medium transition"
          >
            Add Contact Info via Admin Panel
          </button>
        </div>
      </div>
    );
  }

  // ---------- MAIN ----------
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
          {contact.headerSubtitle ||
            "Open to research collaborations, graduate assistantship opportunities, and technical inquiries."}
        </p>
      </div>

      {/* Info Cards Grid */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {/* Email */}
        {contact.email && (
          <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl text-center hover:border-emerald-500/50 transition duration-300">
            <div className="text-emerald-400 text-3xl flex justify-center mb-3">
              <FaEnvelope />
            </div>
            <h3 className="text-lg font-bold text-white">Email Address</h3>
            <p className="text-gray-400 text-sm mt-1 break-all">
              {contact.email}
            </p>
            <a
              href={`mailto:${contact.email}`}
              className="inline-block text-emerald-400 text-xs font-semibold mt-3 hover:underline"
            >
              Send Academic Mail →
            </a>
          </div>
        )}

        {/* Location */}
        {contact.location && (
          <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl text-center hover:border-emerald-500/50 transition duration-300">
            <div className="text-emerald-400 text-3xl flex justify-center mb-3">
              <FaMapMarkerAlt />
            </div>
            <h3 className="text-lg font-bold text-white">Location</h3>
            <p className="text-gray-400 text-sm mt-1">{contact.location}</p>
            {contact.timezone && (
              <span className="inline-block text-gray-500 text-xs mt-3">
                {contact.timezone}
              </span>
            )}
          </div>
        )}

        {/* Academic Profiles */}
        {(contact.github || contact.linkedin) && (
          <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl text-center hover:border-emerald-500/50 transition duration-300">
            <div className="text-emerald-400 text-3xl flex justify-center gap-4 mb-3">
              {contact.linkedin && <FaLinkedin />}
              {contact.github && <FaGithub />}
            </div>
            <h3 className="text-lg font-bold text-white">Profiles</h3>
            <p className="text-gray-400 text-sm mt-1">
              {contact.github && contact.linkedin
                ? "GitHub & LinkedIn"
                : contact.github
                  ? "GitHub"
                  : "LinkedIn"}
            </p>
            <div className="flex justify-center gap-3 text-xs mt-3">
              {contact.github && (
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-400 hover:underline font-semibold"
                >
                  GitHub
                </a>
              )}
              {contact.github && contact.linkedin && (
                <span className="text-gray-600">|</span>
              )}
              {contact.linkedin && (
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-400 hover:underline font-semibold"
                >
                  LinkedIn
                </a>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Form */}
      {/* <div className="bg-gray-900 border border-gray-800 p-6 md:p-8 rounded-xl max-w-2xl mx-auto">
        <h3 className="text-xl font-bold text-white mb-6 text-center">
          Send a Message
        </h3>

        {submitMsg.text && (
          <div
            className={`text-xs rounded-md px-3 py-2 mb-4 border ${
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
              className="p-3 w-full bg-gray-800 border border-gray-700 rounded-lg text-white text-sm placeholder-gray-500 focus:outline-none focus:border-emerald-500"
            />
            <input
              type="text"
              name="affiliation"
              placeholder="Affiliation / Organization"
              value={form.affiliation}
              onChange={handleChange}
              className="p-3 w-full bg-gray-800 border border-gray-700 rounded-lg text-white text-sm placeholder-gray-500 focus:outline-none focus:border-emerald-500"
            />
          </div>
          <input
            type="email"
            name="email"
            placeholder="Your Email Address *"
            value={form.email}
            onChange={handleChange}
            required
            className="p-3 w-full bg-gray-800 border border-gray-700 rounded-lg text-white text-sm placeholder-gray-500 focus:outline-none focus:border-emerald-500"
          />
          <textarea
            name="message"
            placeholder="Message / Inquiry details... *"
            value={form.message}
            onChange={handleChange}
            required
            rows="4"
            className="p-3 w-full bg-gray-800 border border-gray-700 rounded-lg text-white text-sm placeholder-gray-500 focus:outline-none focus:border-emerald-500"
          />

          <button
            type="submit"
            disabled={submitting}
            className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition duration-300 text-sm"
          >
            <FaPaperPlane />
            {submitting ? "Sending..." : "Submit Inquiry"}
          </button>
        </form>
      </div> */}
    </div>
  );
};

export default Contact;