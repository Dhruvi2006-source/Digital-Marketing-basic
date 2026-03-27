import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from "framer-motion";

const API_URL = import.meta.env.VITE_API_URL;

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
      const fetchProjects = async () => {
          try {
             const { data } = await axios.get(`${API_URL}/portfolio`);
             if(data.success) {
                 setProjects(data.data.projects);
             }
          } catch (error) {
            console.error('Error fetching projects', error);
          } finally {
              setLoading(false);
          }
      };
      fetchProjects();
  }, []);

  return (
    <section id="projects" className="w-full py-10 flex flex-col justify-center">
      <div className="w-full px-6 md:px-12 lg:px-24 xl:px-32 2xl:px-48 mx-auto flex flex-col justify-center h-full text-center md:text-left">
        <motion.div 
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5 }}
           viewport={{ once: true }}
           className="pb-8"
        >
          <h2 className="text-4xl font-bold inline border-b-4 border-orange-500 dark:border-purple-500 text-slate-800 dark:text-white">Projects</h2>
          <p className="mt-6 text-slate-500 dark:text-gray-400">Check out some of my recent work</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 px-12 sm:px-0">
          {loading ? (
             <p className="text-slate-500 dark:text-slate-400">Loading projects...</p>
          ) : (
             projects.map((project, index) => (
                 <motion.div
                    key={project._id}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="shadow-md shadow-orange-900/5 dark:shadow-none border border-slate-200 dark:border-transparent rounded-lg overflow-hidden flex flex-col bg-white dark:bg-gray-800"
                 >
                    <div className="overflow-hidden h-48">
                        <img 
                          src={project.imageUrl} 
                          alt={project.title} 
                          className="w-full h-full object-cover hover:scale-110 duration-500 cursor-pointer" 
                        />
                    </div>
                    
                    <div className="p-6 flex-1 flex flex-col">
                        <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-4">{project.title}</h3>
                        <div className="flex-1 space-y-2 mb-4">
                            {project.problem && (
                                <div>
                                    <span className="font-bold text-slate-700 dark:text-slate-200 text-sm">Problem : </span>
                                    <span className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{project.problem}</span>
                                </div>
                            )}
                            {project.solution && (
                                <div>
                                    <span className="font-bold text-slate-700 dark:text-slate-200 text-sm">Solution I given : </span>
                                    <span className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{project.solution}</span>
                                </div>
                            )}
                            {project.description && (
                                <div className="mt-2 text-slate-500 dark:text-gray-400 text-sm whitespace-pre-line leading-relaxed">
                                    {project.description}
                                </div>
                            )}
                        </div>
                        
                        <div className="flex flex-wrap gap-2 mb-4">
                            {project.technologies.map((tech, i) => (
                                <span key={i} className="text-xs text-orange-600 bg-orange-100 dark:text-purple-300 dark:bg-purple-900/30 px-2 py-1 rounded-md">
                                    {tech}
                                </span>
                            ))}
                        </div>

                        <div className="flex flex-wrap gap-4 mt-auto pt-4 border-t border-slate-200 dark:border-gray-700">
                          <a 
                             href={project.liveLink} 
                             target="_blank" 
                             rel="noreferrer" 
                             className="text-orange-600 dark:text-white hover:text-orange-500 dark:hover:text-purple-400 font-medium px-4 py-2 border border-transparent hover:border-orange-500 dark:hover:border-purple-500 rounded-md transition-all"
                          >
                             Live Demo
                          </a>
                          
                        </div>
                    </div>
                 </motion.div>
             ))
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;
