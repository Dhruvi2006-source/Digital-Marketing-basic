import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaStore } from 'react-icons/fa';

const futureProjects = [
  {
    title: 'EdTech Platform for Coaching Classes',
    description: 'A comprehensive solution designed to help coaching institutes manage students, conduct online assessments, track performance, and stream live classes effortlessly.',
    icon: <FaGraduationCap className="text-3xl text-orange-500 dark:text-purple-500" />,
    problem: 'I noticed coaching institutes struggle with disorganized data, juggling multiple apps for live classes, grading, and student management, which wastes hours of teaching time.',
    features: ['Unified dashboard for Student & Batch Management', 'Integrated Online Assessment & Grading system', 'Seamless Live Class Integration from one place'],
  },
  {
    title: 'Small Business Operating System',
    description: 'An all-in-one management tool built specifically for local and small businesses to handle inventory, invoicing, and customer relationships from a single dashboard.',
    icon: <FaStore className="text-3xl text-orange-500 dark:text-purple-500" />,
    problem: 'Local business owners often get overwhelmed switching between separate notebooks or apps for inventory, invoices, and customer tracking, preventing them from focusing on growth.',
    features: ['Centralized Inventory Tracking to sync stock instantly', 'Automated Invoicing to save hours of manual entry', 'Built-in CRM & Analytics to know exactly who is buying'],
  }
];

const FutureProjects = () => {
  return (
    <section className="w-full py-16 flex flex-col justify-center bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
      <div className="w-full px-6 md:px-12 lg:px-24 xl:px-32 2xl:px-48 mx-auto flex flex-col justify-center h-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="pb-12"
        >
          <h2 className="text-4xl font-bold inline border-b-4 border-orange-500 dark:border-purple-500 text-slate-800 dark:text-white">
            Upcoming Projects
          </h2>
          <p className="mt-6 text-xl text-slate-600 dark:text-slate-300 font-medium max-w-2xl mx-auto">
            A sneak peek into some of the powerful solutions I am currently developing.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full pt-8 max-w-5xl mx-auto">
          {futureProjects.map((proj, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-8 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] dark:shadow-[0_4px_20px_rgb(0,0,0,0.2)] hover:-translate-y-2 hover:shadow-xl transition-all duration-300 flex flex-col text-left group"
            >
              <div className="bg-slate-50 dark:bg-slate-900 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                {proj.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-4 group-hover:text-orange-500 dark:group-hover:text-purple-400 transition-colors duration-300">
                {proj.title}
              </h3>
              
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                {proj.description}
              </p>

              <div className="bg-slate-50 dark:bg-slate-900/50 p-5 rounded-xl border border-slate-100 dark:border-slate-700/50 flex-grow flex flex-col">
                <div className="mb-6">
                  <h4 className="font-semibold text-sm text-slate-800 dark:text-white mb-2 uppercase tracking-wider">
                    The Problem
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 italic">
                    "{proj.problem}"
                  </p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-sm text-slate-800 dark:text-white mb-3 uppercase tracking-wider">
                    My Solution
                  </h4>
                  <ul className="space-y-3">
                    {proj.features.map((feature, i) => (
                      <li key={i} className="flex items-start text-sm text-slate-600 dark:text-slate-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-orange-500 dark:bg-purple-500 mt-1.5 mr-3 shrink-0"></span>
                        <span className="leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FutureProjects;
