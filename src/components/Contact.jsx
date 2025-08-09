import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-indigo-900 via-purple-900 to-pink-900 p-8">
      <motion.div
        initial={{ opacity: 0, y: 70, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative max-w-md w-full bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-700 rounded-3xl p-10 shadow-2xl shadow-pink-500/60"
      >
        {/* Glowing animated border */}
        <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-400 blur opacity-70 animate-tilt" />
        <div className="relative bg-black bg-opacity-70 rounded-3xl p-8">
          <h2 className="text-4xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 drop-shadow-lg text-center">
            Get in Touch
          </h2>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              {["name", "email"].map((field) => (
                <motion.div
                  key={field}
                  className="relative"
                  whileFocus={{ scale: 1.03 }}
                >
                  <input
                    type={field === "email" ? "email" : "text"}
                    name={field}
                    placeholder={field === "name" ? "Your Name" : "Your Email"}
                    value={formData[field]}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent border-b-2 border-purple-400 text-white placeholder-purple-300 px-1 py-2 focus:outline-none focus:border-pink-400 transition"
                  />
                </motion.div>
              ))}

              <motion.div whileFocus={{ scale: 1.03 }} className="relative">
                <textarea
                  name="message"
                  rows="5"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent border-b-2 border-purple-400 text-white placeholder-purple-300 px-1 py-2 resize-none focus:outline-none focus:border-pink-400 transition"
                />
              </motion.div>

              <motion.button
                whileHover={{ scale: 1.07, boxShadow: "0 0 15px #ec4899" }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="w-full bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 py-3 rounded-lg font-semibold text-white shadow-lg transition"
              >
                Send Message
              </motion.button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-white text-center text-lg font-semibold py-10"
            >
              🎉 Thank you for your message! I’ll get back to you soon.
            </motion.div>
          )}
        </div>
      </motion.div>

      <style>{`
        @keyframes tilt {
          0%, 100% {
            transform: rotate(0deg);
          }
          50% {
            transform: rotate(3deg);
          }
        }
        .animate-tilt {
          animation: tilt 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
