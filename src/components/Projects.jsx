import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Bookstore App",
    desc: "A full-stack bookstore web app with React & Node.js.",
    url: "https://github.com/Nirmal991744/BookstoreApp",
    liveUrl: "https://versal-e-commerce-mern-project.vercel.app/", // Replace with actual live demo URL if available
    screenshot:
      "https://raw.githubusercontent.com/Nirmal991744/BookstoreApp/main/screenshot.png", // Replace with real screenshot or placeholder
  },
  {
    title: "E-commerce Mini-Mart",
    desc: "Complete MERN e-commerce project with cart & checkout.",
    url: "https://github.com/Nirmal991744/versal--E-commerce-MERN-PROJECT",
    liveUrl: "mini-mart-frontend.vercel.app",
    screenshot:
      "https://raw.githubusercontent.com/Nirmal991744/versal--E-commerce-MERN-PROJECT/main/screenshot.png",
  },
  {
    title: "Mini-Mart Backend",
    desc: "Backend API for the MERN e-commerce project, secure and scalable.",
    url: "https://github.com/Nirmal991744/versal--E-commerce-Backend",
    liveUrl: null, // Backend usually no live demo
    screenshot:
      "https://raw.githubusercontent.com/Nirmal991744/versal--E-commerce-Backend/main/screenshot.png",
  },
  {
    title: "Todo List (Colour Changer)",
    desc: "A simple interactive web app built with HTML, CSS, JS.",
    url: "https://github.com/Nirmal991744/colour-changer",
    liveUrl: "todo-list-frontend-delta-puce.vercel.app",
    screenshot: "todo-list-frontend-delta-puce.vercel.app",
  },
];

// Fallback image if screenshot is missing
const fallbackScreenshot =
  "https://via.placeholder.com/400x250?text=Project+Screenshot";

export default function Projects() {
  return (
    <section className="py-16 bg-gradient-to-r from-purple-100 via-pink-50 to-yellow-100">
      <h2 className="text-center text-5xl font-extrabold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-purple-700 via-pink-500 to-yellow-500">
        My Projects
      </h2>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 px-6">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer flex flex-col"
            whileHover={{ scale: 1.05, y: -10 }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.15, duration: 0.6, ease: "easeOut" }}
            onClick={() =>
              window.open(project.liveUrl || project.url, "_blank")
            }
          >
            <img
              src={project.screenshot || fallbackScreenshot}
              alt={`${project.title} screenshot`}
              className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
              loading="lazy"
              onError={(e) => (e.target.src = fallbackScreenshot)}
            />
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-2xl font-semibold mb-3 text-gray-800">
                {project.title}
              </h3>
              <p className="text-gray-600 flex-grow">{project.desc}</p>
              <div className="mt-6 flex justify-between items-center">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-600 hover:text-purple-800 font-semibold underline"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Live Demo
                  </a>
                )}
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-600 hover:text-pink-800 font-semibold underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  GitHub Repo
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
