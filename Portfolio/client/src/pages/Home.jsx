import React from 'react';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import About from '../components/About';
import WhyChooseMe from '../components/WhyChooseMe';
import Services from '../components/Services';
import Process from '../components/Process';
import Solutions from '../components/Solutions';
import FutureProjects from '../components/FutureProjects';

const Home = () => {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <WhyChooseMe />
      <Services />
      <Process />
      <Solutions />
      <FutureProjects />
    </>
  );
};

export default Home;
