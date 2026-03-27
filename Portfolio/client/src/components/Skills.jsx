import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from "framer-motion";

// Since we are mocking icons from DB with strings, we'll map them here for React Icons
import * as FontAwesome from 'react-icons/fa';
import * as SimpleIcons from 'react-icons/si';

const API_URL = import.meta.env.VITE_API_URL;

const getIconElement = (iconName) => {
    if(FontAwesome[iconName]) return React.createElement(FontAwesome[iconName], { size: 40 });
    if(SimpleIcons[iconName]) return React.createElement(SimpleIcons[iconName], { size: 40 });
    return React.createElement(FontAwesome.FaCode, { size: 40 }); // Fallback
};

const Skills = () => {
  
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const fetchskills = async () => {
      try {
        const { data } = await axios.get(`${API_URL}/portfolio`);
        if (data.success) {
          setSkills(data.data.skills);
        }
      } catch (error) {
        console.error("Error fetching skills", error);
      } finally {
        setLoading(false);
      }
    };
    fetchskills();
  }, []);

  const categories = [
    "All",
    ...new Set(skills.map((s) => s.category).filter(Boolean)),
  ];

  const filteredskills =
    selectedCategory === "All"
      ? skills
      : skills.filter((s) => s.category === selectedCategory);

  return (
    <section id="skills" className="w-full py-10 flex flex-col justify-center">
      <div className="w-full px-6 md:px-12 lg:px-24 xl:px-32 2xl:px-48 mx-auto flex flex-col justify-center h-full text-center md:text-left">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="pb-8 flex flex-col items-center md:items-start"
        >
          <div className="inline-block">
            <h2 className="text-4xl font-bold border-b-4 border-orange-500 dark:border-purple-500 text-slate-800 dark:text-white">
              Technologies
            </h2>
          </div>
          <p className="mt-6 text-slate-500 dark:text-gray-400">
            These are the technologies I've worked with
          </p>
        </motion.div>

        {!loading && skills.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center md:justify-start gap-3 mb-8 px-4 sm:px-0"
          >
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  selectedCategory === cat
                    ? "bg-orange-500 text-white shadow-lg shadow-orange-500/40 dark:bg-purple-600 dark:shadow-purple-600/40 scale-105"
                    : "bg-slate-200 text-slate-600 hover:bg-slate-300 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        )}

        <div className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 lg:gap-8 text-center py-4 px-4 sm:px-0">
          {loading ? (
            <p className="text-slate-500 dark:text-slate-400 col-span-full">
              Loading skills...
            </p>
          ) : filteredskills.length === 0 ? (
            <p className="text-slate-500 dark:text-slate-400 col-span-full">
              No Technology is found for this category.
            </p>
          ) : (
            <AnimatePresence mode="popLayout">
              {filteredskills.map((skill, index) => (
                <motion.div
                  layout
                  key={skill._id || index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ duration: 0.3 }}
                  className="shadow-md shadow-orange-900/5 hover:shadow-orange-500/20 dark:shadow-none dark:hover:shadow-purple-600/50 border border-slate-200 dark:border-gray-700 bg-white dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer duration-300"
                >
                  <div className="text-orange-500 dark:text-purple-400 mb-4 transition-transform duration-300 transform group-hover:scale-110">
                    {getIconElement(skill.icon)}
                  </div>
                  <p className="mt-2 text-slate-700 dark:text-slate-200 font-bold tracking-wide">
                    {skill.name}
                  </p>
                  <p className="text-xs font-medium text-slate-400 dark:text-gray-500 mt-1 uppercase tracking-wider">
                    {skill.category}
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
};

export default Skills;
