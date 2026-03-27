import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaInstagram, FaFacebook } from 'react-icons/fa';
import { SiFiverr } from "react-icons/si";

const Footer = () => {
  return (
    <footer className="w-full bg-slate-100 dark:bg-gray-900 border-t border-slate-200 dark:border-gray-800 transition-colors duration-500">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Column 1: Portfolio Info */}
        <div className="flex flex-col">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-4">
            Dhruvi.Dev
          </h2>
          <p className="text-sm text-slate-500 dark:text-gray-400 leading-relaxed pr-4">
            Available for freelance projects and collaborations! <br/>Here you will
            find my latest projects, a display of my skills, and more details
            about my software development journey.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div className="flex flex-col">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">
            Quick Links
          </h3>
          <ul className="space-y-3 text-sm text-slate-500 dark:text-gray-400">
            <li>
              <a
                href="/"
                className="hover:text-orange-600 dark:hover:text-white transition-colors"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="hover:text-orange-600 dark:hover:text-white transition-colors"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="skills"
                className="hover:text-orange-600 dark:hover:text-white transition-colors"
              >
                Technologies
              </a>
            </li>
            <li>
              <a
                href="projects"
                className="hover:text-orange-600 dark:hover:text-white transition-colors"
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href="contact"
                className="hover:text-orange-600 dark:hover:text-white transition-colors"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact Info */}
        <div className="flex flex-col">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">
            Contact Info
          </h3>
          <ul className="space-y-3 text-sm text-slate-500 dark:text-gray-400">
            <li className="flex items-center space-x-3">
              <FaEnvelope className="w-4 h-4" />
              <a
                href="mailto:technicaldhruvi06@gmail.com"
                className="hover:text-orange-600 dark:hover:text-white transition-colors"
              >
                technicaldhruvi06@gmail.com
              </a>
            </li>
            <li className="flex items-center space-x-3">
              <FaGithub className="w-4 h-4" />
              <a
                href={import.meta.env.VITE_Github_Profile_URL}
                target="_blank"
                rel="noreferrer"
                className="hover:text-orange-600 dark:hover:text-white transition-colors"
              >
                GitHub Profile
              </a>
            </li>
            <li className="flex items-center space-x-3">
              <FaLinkedin className="w-4 h-4" />
              <a
                href={import.meta.env.VITE_LinkedIn_Profile_URL}
                target="_blank"
                rel="noreferrer"
                className="hover:text-orange-600 dark:hover:text-white transition-colors"
              >
                LinkedIn Profile
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Follow Us */}
        <div className="flex flex-col">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">
            Follow Us
          </h3>
          <div className="flex space-x-3 flex-wrap gap-y-3">
            <a
              href={import.meta.env.VITE_Github_Profile_URL}
              target="_blank"
              rel="noreferrer"
              className="bg-slate-200 dark:bg-gray-800 text-slate-500 hover:text-black dark:text-gray-400 dark:hover:text-white transition-colors rounded-full p-2.5 flex items-center justify-center hover:scale-110"
              aria-label="GitHub"
            >
              <FaGithub size={16} />
            </a>
            <a
              href={import.meta.env.VITE_Fiverr_Profile_URL}
              target="_blank"
              rel="noreferrer"
              className="bg-slate-200 dark:bg-gray-800 text-slate-500 hover:text-[#00b22d] dark:text-gray-400 dark:hover:text-[#00b22d] transition-colors rounded-full p-2.5 flex items-center justify-center hover:scale-110"
              aria-label="Fiverr"
            >
              <SiFiverr size={16} />
            </a>
            <a
              href={import.meta.env.VITE_LinkedIn_Profile_URL}
              target="_blank"
              rel="noreferrer"
              className="bg-slate-200 dark:bg-gray-800 text-slate-500 hover:text-[#0a66c2] dark:text-gray-400 dark:hover:text-[#0a66c2] transition-colors rounded-full p-2.5 flex items-center justify-center hover:scale-110"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={16} />
            </a>
            <a
              href={import.meta.env.VITE_Facebook_Profile_URL}
              target="_blank"
              rel="noreferrer"
              className="bg-slate-200 dark:bg-gray-800 text-slate-500 hover:text-[#1877f2] dark:text-gray-400 dark:hover:text-[#1877f2] transition-colors rounded-full p-2.5 flex items-center justify-center hover:scale-110"
              aria-label="Facebook"
            >
              <FaFacebook size={16} />
            </a>
            <a
              href={import.meta.env.VITE_Insta_Profile_URL}
              target="_blank"
              rel="noreferrer"
              className="bg-slate-200 dark:bg-gray-800 text-slate-500 hover:text-[#E1306C] dark:text-gray-400 dark:hover:text-[#E1306C] transition-colors rounded-full p-2.5 flex items-center justify-center hover:scale-110"
              aria-label="Instagram"
            >
              <FaInstagram size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Section */}
      <div className="w-full border-t border-slate-200 dark:border-gray-800/60 py-5 transition-colors duration-500">
        <div className="w-full px-6 flex justify-center">
          <p className="text-sm font-medium text-slate-500 dark:text-gray-400">
            Copyright &copy; {new Date().getFullYear()}{" "}
            <span className="text-orange-600 dark:text-purple-500">Dhruvi</span>
            . All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
