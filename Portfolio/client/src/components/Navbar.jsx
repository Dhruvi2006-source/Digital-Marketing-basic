import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaBars, FaTimes, FaSun, FaMoon } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { id: 1, label: "home", path: "/" },
    { id: 3, label: "experience", path: "/experience" },
    { id: 4, label: "services", path: "/services" },
    { id: 5, label: "Technologies", path: "/skills" },
    { id: 6, label: "projects", path: "/projects" },
    { id: 7, label: "contact", path: "/contact" },
  ];

  return (
    <nav
      className={`fixed w-full top-0 z-50 transition-all duration-500 border-b ${
        scrolled
          ? "bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl shadow-lg shadow-orange-500/5 dark:shadow-purple-900/10 border-slate-200 dark:border-slate-800"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="w-full flex justify-between items-center h-20 px-6 md:px-12 lg:px-24 xl:px-32 2xl:px-48">
      <div>
        <Link to="/" className="text-3xl font-bold font-signature ml-2 cursor-pointer text-slate-800 dark:text-white hover:text-orange-500 dark:hover:text-purple-400 transition-colors tracking-wide">
          Dhruvi.dev
          <span className="text-orange-500 dark:text-purple-500">.</span>
        </Link>
      </div>

      <ul className="hidden md:flex items-center">
        {links.map(({ id, label, path }) => (
          <li
            key={id}
            className="px-5 cursor-pointer capitalize font-medium text-slate-600 dark:text-slate-300 hover:text-orange-500 dark:hover:text-purple-400 duration-200 text-sm tracking-wide"
          >
            <Link to={path} className="relative group">
              {label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 dark:bg-purple-500 transition-all group-hover:w-full"></span>
            </Link>
          </li>
        ))}
        {/* Desktop Theme Toggle */}
        <li className="px-5 border-l border-slate-300 dark:border-slate-700 ml-2">
          <button
            onClick={toggleTheme}
            className="text-slate-600 dark:text-slate-300 hover:text-orange-500 dark:hover:text-purple-400 transition-colors p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Toggle Theme"
          >
            {theme === "light" ? <FaMoon size={18} /> : <FaSun size={18} />}
          </button>
        </li>
      </ul>

      <div className="flex items-center md:hidden">
        {/* Mobile Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="text-slate-600 dark:text-slate-300 mr-4 hover:text-orange-500 dark:hover:text-purple-400 transition-colors"
          aria-label="Toggle Theme"
        >
          {theme === "light" ? <FaMoon size={22} /> : <FaSun size={22} />}
        </button>

        <div
          onClick={() => setIsOpen(!isOpen)}
          className="cursor-pointer z-50 text-slate-600 dark:text-slate-300 hover:text-orange-500 dark:hover:text-purple-400 transition-colors"
        >
          {isOpen ? <FaTimes size={28} /> : <FaBars size={28} />}
        </div>
      </div>
      </div>

      {isOpen && (
        <motion.ul
          initial={{ opacity: 0, x: "100%" }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: "100%" }}
          className="flex flex-col justify-center items-center absolute top-0 left-0 w-full h-screen bg-slate-50/95 dark:bg-slate-950/95 backdrop-blur-3xl z-40"
        >
          {links.map(({ id, label, path }) => (
            <li
              key={id}
              className="px-4 cursor-pointer capitalize py-6 text-3xl font-medium text-slate-700 dark:text-slate-300 hover:text-orange-500 dark:hover:text-purple-400 tracking-widest transition-colors duration-200"
            >
              <Link onClick={() => setIsOpen(!isOpen)} to={path}>
                {label}
              </Link>
            </li>
          ))}
        </motion.ul>
      )}
    </nav>
  );
};

export default Navbar;
