import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Project from './models/Project.js';
import Experience from './models/Experience.js';
import Skill from './models/Skill.js';

dotenv.config();

// Temporary connection string if env var is missing
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/portfolio';

const seedData = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB Connected for seeding');

    // Clear existing data
    await Project.deleteMany();
    await Experience.deleteMany();
    await Skill.deleteMany();

    const projects = [
      {
        title: 'AI Powered Financial App',
        description: 'A mobile-integrated financial backend developed with Express, MongoDB, and OpenAI API.',
        imageUrl: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop',
        technologies: ['Node.js', 'Express', 'MongoDB', 'OpenAI', 'AWS'],
        liveLink: 'https://example.com',
        repoLink: 'https://github.com/example/repo'
      },
      {
        title: 'Travel Agency App',
        description: 'A full-stack application built for a travel agency to manage bookings and tours.',
        imageUrl: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1000&auto=format&fit=crop',
        technologies: ['NextJS', 'NestJS', 'MySQL', 'AWS'],
        liveLink: 'https://example.com',
        repoLink: 'https://github.com/example/repo'
      },
       {
        title: 'AI Powered Real Estate',
        description: 'A robust platform integrating AI for image generation and text description generation.',
        imageUrl: 'https://images.unsplash.com/photo-1560518846-1ea908ce3823?q=80&w=1000&auto=format&fit=crop',
        technologies: ['React', 'Express', 'MongoDB', 'Stripe', 'Replicate'],
        liveLink: 'https://example.com',
        repoLink: 'https://github.com/example/repo'
      }
    ];

    const experiences = [
       {
        role: 'Software Engineer I',
        company: 'Teton Private Ltd',
        duration: 'Jan 2022 - Present',
        description: 'Developed and maintained various web applications using React, NextJS, and Node.js. Optimized backend services and implemented complex UI components.'
      },
      {
        role: 'Freelance Developer',
        company: 'Self-Employed',
        duration: 'Jan 2018 - Present',
        description: 'Built multiple full-stack applications for diverse clients. Handled everything from requirement gathering to deployment and maintenance.'
      }
    ];

    const skills = [
      { name: 'JavaScript', category: 'Frontend', icon: 'FaJs' },
      { name: 'React', category: 'Frontend', icon: 'FaReact' },
      { name: 'Next.js', category: 'Frontend', icon: 'SiNextdotjs' },
      { name: 'Tailwind CSS', category: 'Frontend', icon: 'SiTailwindcss' },
      { name: 'Node.js', category: 'Backend', icon: 'FaNodeJs' },
      { name: 'Express', category: 'Backend', icon: 'SiExpress' },
      { name: 'MongoDB', category: 'Database', icon: 'SiMongodb' },
      { name: 'Docker', category: 'Tools', icon: 'FaDocker' },
      { name: 'AWS', category: 'Tools', icon: 'FaAws' },
    ];

    await Project.insertMany(projects);
    await Experience.insertMany(experiences);
    await Skill.insertMany(skills);

    console.log('Data Imported Successfully!');
    process.exit();
  } catch (error) {
    console.error('Error with data import:', error);
    process.exit(1);
  }
};

seedData();
