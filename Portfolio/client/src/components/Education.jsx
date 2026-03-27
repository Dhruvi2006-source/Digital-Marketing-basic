import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const API_URL = import.meta.env.VITE_API_URL;

const Education = () => {
  const [education, setEducation] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEducation = async () => {
      try {
         const { data } = await axios.get(`${API_URL}/portfolio`);
         if(data.success) {
             setEducation(data.data.education);
         }
      } catch (error) {
        console.error('Error fetching education', error);
      } finally {
          setLoading(false);
      }
    };
    fetchEducation();
  }, []);

  return (
    <section id="education" className="w-full py-20 flex flex-col justify-center">
      <div className="w-full px-6 md:px-12 lg:px-24 xl:px-32 2xl:px-48 mx-auto flex flex-col justify-center h-full text-center md:text-left">
        <motion.div 
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5 }}
           viewport={{ once: true }}
           className="pb-8"
        >
          <h2 className="text-4xl font-bold inline border-b-4 border-orange-500 dark:border-purple-500 text-slate-800 dark:text-white">Education</h2>
          <p className="mt-6 text-slate-500 dark:text-gray-400">My academic background</p>
        </motion.div>

        <div className="flex flex-col gap-6 w-full pt-8">
            {loading ? (
                <p className="text-slate-500 dark:text-slate-400">Loading education...</p>
            ) : (
                education.map((edu, index) => (
                   <motion.div
                       key={edu._id}
                       initial={{ opacity: 0, x: -50 }}
                       whileInView={{ opacity: 1, x: 0 }}
                       transition={{ duration: 0.5, delay: index * 0.2 }}
                       viewport={{ once: true }}
                       className="border border-slate-200 dark:border-gray-700 bg-white dark:bg-gray-800/50 p-6 rounded-lg shadow-lg shadow-orange-900/5 hover:shadow-orange-500/20 dark:shadow-none dark:hover:shadow-purple-900/40 transition-shadow duration-300 left-border-accent relative overflow-hidden"
                   >
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-linear-to-b from-orange-400 to-orange-600 dark:from-purple-500 dark:to-purple-700 rounded-l-md"></div>
                        <h3 className="text-2xl font-semibold text-slate-800 dark:text-white mb-1 pl-3">{edu.degree}</h3>
                        <div className="flex justify-between items-center mt-2 text-slate-500 dark:text-gray-400 font-medium pl-3">
                            <span className="text-orange-600 dark:text-purple-400">{edu.institution}</span>
                            <span className="text-sm bg-orange-100 text-orange-800 dark:bg-gray-700 dark:text-gray-200 px-3 py-1 rounded-full">{edu.duration}</span>
                        </div>

                   </motion.div>
                ))
            )}
        </div>
      </div>
    </section>
  );
};

export default Education;
