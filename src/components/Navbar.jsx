import { useState } from "react";
import { motion } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";
import { Link } from "react-router-dom"; // make sure react-router-dom is installed

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <motion.nav
      className="fixed top-0 left-0 w-full bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 shadow-lg z-50"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 80 }}
    >
      <div className="container mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <motion.h1
          className="text-2xl md:text-3xl font-bold text-white whitespace-nowrap"
          whileHover={{ scale: 1.1 }}
        >
          <Link to="/">Nirmal Singh</Link>
        </motion.h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6">
          {navItems.map(({ name, path }, index) => (
            <motion.li
              key={index}
              className="cursor-pointer text-white font-medium hover:text-yellow-300 transition"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to={path}>{name}</Link>
            </motion.li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white text-3xl"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.ul
          className="md:hidden flex flex-col items-center gap-4 bg-gradient-to-b from-orange-500 to-pink-500 py-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {navItems.map(({ name, path }, index) => (
            <motion.li
              key={index}
              className="cursor-pointer text-white text-lg font-medium hover:text-yellow-300 transition"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOpen(false)}
            >
              <Link to={path}>{name}</Link>
            </motion.li>
          ))}
        </motion.ul>
      )}
    </motion.nav>
  );
}
