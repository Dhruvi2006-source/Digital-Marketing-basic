import React from 'react';
import { motion } from 'framer-motion';
import ProfileImage from '../assets/Dhruvi-Final-crop.jpeg'; // Replace with actual image path or URL

const Hero = () => {
  return (
    <section
      id="home"
      className="w-full flex flex-col justify-center items-center pt-10  overflow-hidden relative"
    >
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-400/20 dark:bg-purple-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-60 dark:opacity-50 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-red-400/20 dark:bg-indigo-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-60 dark:opacity-50 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-yellow-400/20 dark:bg-pink-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-60 dark:opacity-50 animate-blob animation-delay-4000"></div>
      </div>

      <div className="w-full flex flex-col-reverse md:flex-row items-center justify-center px-6 md:px-12 lg:px-24 xl:px-32 2xl:px-48 gap-8 relative z-10">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col justify-center text-center md:text-left md:w-1/2"
        >
          <span className="text-orange-600 dark:text-purple-400 font-bold dark:font-medium tracking-wider mb-2 uppercase text-sm">
            Helping businesses build better web apps
          </span>
          <h1 className="text-4xl sm:text-7xl font-extrabold text-slate-800 dark:text-slate-100 mb-4 leading-tight">
            I'm a <br />
            <span className="text-orange-600 dark:text-white">
              Software Developer
            </span>
          </h1>

          <p className="text-slate-600 dark:text-slate-400 py-4 max-w-lg text-lg mb-8 leading-relaxed font-light dark:font-light">
            I build fast, scalable web applications using React, Node.js, and
            modern tools. I help businesses turn ideas into reliable digital
            products.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-center md:items-start justify-center md:justify-start">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/projects"
              className="group relative w-fit px-8 py-3.5 flex items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-red-500 dark:from-purple-600 dark:to-indigo-600 cursor-pointer text-white font-medium shadow-[0_0_20px_rgba(249,115,22,0.3)] dark:shadow-[0_0_20px_rgba(147,51,234,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)] dark:hover:shadow-[0_0_30px_rgba(147,51,234,0.5)] transition-all overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 group-hover:translate-x-full -translate-x-full transition-transform duration-500 ease-in-out skew-x-12"></div>
              <span className="relative z-10 flex items-center">
                View Work
                <span className="group-hover:rotate-90 duration-300 ml-2">
                  →
                </span>
              </span>
            </motion.a>

            <motion.a
              whileHover={{
                scale: 1.05,
                backgroundColor: "rgba(241, 245, 249, 0.8)",
              }}
              whileTap={{ scale: 0.95 }}
              href="/Dhruvi_profolio_resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="text-slate-700 dark:text-slate-200 w-fit px-8 py-3.5 flex items-center justify-center rounded-full border border-slate-300 dark:border-slate-600/50 hover:border-orange-400/50 dark:hover:border-purple-400/50 dark:hover:bg-slate-800 transition-colors cursor-pointer backdrop-blur-sm"
            >
              Download Resume
            </motion.a>
          </div>
        </motion.div>

        {/* Photo Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="md:w-1/2 flex justify-center items-center mb-10 md:mb-0 relative"
        >
          {/* Decorative rings around photo */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-orange-300 to-red-300 dark:from-purple-500 dark:to-pink-500 blur-2xl opacity-40 dark:opacity-20 animate-pulse"></div>
          <div className="absolute w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] md:w-[400px] md:h-[400px] rounded-full border border-orange-500/30 dark:border-purple-500/30 animate-[spin_10s_linear_infinite]"></div>
          <div className="absolute w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] md:w-[440px] md:h-[440px] rounded-full border border-red-500/20 dark:border-indigo-500/20 border-dashed animate-[spin_15s_linear_infinite_reverse]"></div>

          <motion.div className="relative z-10 w-[250px] h-[250px] sm:w-[320px] sm:h-[320px] md:w-[360px] md:h-[360px] rounded-[2rem] sm:rounded-[3rem] overflow-hidden bg-white dark:bg-slate-800 border-[6px] border-white dark:border-slate-800 shadow-2xl dark:shadow-2xl shadow-orange-900/10 animate-float group">
            {/* The Image placeholder */}
            <div className="w-full h-full bg-slate-100 dark:bg-slate-700/50 flex flex-col items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/20 dark:from-purple-900/40 to-transparent mix-blend-overlay"></div>
              {/* Replace the src below with the actual image path like '/profile.jpg' when available */}
              <img
                src={ProfileImage}
                alt="Dhruvi - Full Stack Software Developer Profile"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            {/* Glossy overlay */}
            <div className="absolute inset-0 rounded-[2rem] sm:rounded-[3rem] shadow-[inset_0_0_20px_rgba(0,0,0,0.05)] dark:shadow-[inset_0_0_20px_rgba(255,255,255,0.1)] pointer-events-none"></div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
