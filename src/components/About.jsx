import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";

export default function About() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section
      ref={ref}
      className="relative w-full min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden font-[Poppins]"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#fdfbfb] to-[#ebedee]" />

      {/* Glass Card */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 max-w-3xl w-full p-10 text-center text-gray-900 rounded-2xl 
                   backdrop-blur-xl bg-white/60 border border-gray-200 shadow-xl"
      >
        {/* Heading */}
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-500"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          About Me
        </motion.h2>

        {/* Subheading */}
        <motion.h3
          className="text-xl md:text-2xl font-semibold text-gray-700 mb-6"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          MERN Stack Developer & Problem Solver
        </motion.h3>

        {/* Description */}
        <motion.p
          className="text-base md:text-lg leading-relaxed text-gray-800 mb-6"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4, duration: 1 }}
        >
          I’m{" "}
          <span className="font-semibold text-purple-600">Nirmal Singh</span>, a
          passionate{" "}
          <span className="text-pink-500 font-semibold">
            MERN Stack Developer
          </span>{" "}
          currently pursuing{" "}
          <span className="text-yellow-500 font-semibold">B.Tech</span> from
          DevBhoomi Uttarakhand University.
        </motion.p>

        <motion.p
          className="text-base md:text-lg leading-relaxed text-gray-800 mb-6"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 1 }}
        >
          My academic journey includes CBSE Board (10th: 80.4%) and Govt Inter
          College (12th: 80%).
        </motion.p>

        <motion.p
          className="text-base md:text-lg leading-relaxed text-gray-800"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 1 }}
        >
          I love blending{" "}
          <span className="text-purple-500 font-semibold">creativity</span> with{" "}
          <span className="text-yellow-500 font-semibold">logic</span> to build
          full-stack applications that solve real-world problems.
        </motion.p>

        {/* Decorative Line */}
        <motion.div
          className="mt-10 w-20 h-1 bg-gradient-to-r from-purple-500 via-pink-400 to-yellow-400 mx-auto rounded-full"
          initial={{ width: 0 }}
          animate={inView ? { width: "5rem" } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
        />
      </motion.div>

      {/* Floating Blobs */}
      <motion.div
        className="absolute top-24 left-16 w-64 h-64 bg-pink-300 opacity-20 rounded-full mix-blend-multiply filter blur-3xl"
        animate={{ y: [0, 15, 0], x: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
      />
      <motion.div
        className="absolute bottom-16 right-16 w-64 h-64 bg-yellow-300 opacity-20 rounded-full mix-blend-multiply filter blur-3xl"
        animate={{ y: [0, -15, 0], x: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
      />
    </section>
  );
}
