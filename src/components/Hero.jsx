import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const roles = [
  "Full Stack Developer",
  "React & Redux Expert",
  "Backend with Node.js",
  "MERN Stack Enthusiast",
];

export default function Hero() {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let typingSpeed = isDeleting ? 50 : 100;

    const type = () => {
      if (!isDeleting) {
        setText(currentRole.slice(0, index + 1));
        setIndex((prev) => prev + 1);

        if (index + 1 === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 1000);
        }
      } else {
        setText(currentRole.slice(0, index - 1));
        setIndex((prev) => prev - 1);

        if (index - 1 === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    };

    const timer = setTimeout(type, typingSpeed);
    return () => clearTimeout(timer);
  }, [index, isDeleting, roleIndex]);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white px-6">
      {/* Name */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl sm:text-6xl md:text-7xl font-extrabold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent"
      >
        Nirmal Singh
      </motion.h1>

      {/* Typing effect */}
      <motion.h2
        className="mt-4 text-xl sm:text-2xl md:text-3xl font-semibold text-gray-300 min-h-[2.5rem]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {text}
        <span className="border-r-2 border-pink-500 ml-1 animate-blink"></span>
      </motion.h2>

      {/* Buttons */}
      <motion.div
        className="mt-8 flex flex-wrap gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <Link
          to="/projects"
          className="px-6 py-3 bg-pink-600 hover:bg-pink-700 rounded-full shadow-lg transition-all"
        >
          View Projects
        </Link>
        <Link
          to="/contact"
          className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-full shadow-lg transition-all"
        >
          Contact Me
        </Link>
      </motion.div>
    </section>
  );
}
