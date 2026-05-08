import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import AboutHero from '../components/AboutSections/AboutHero';
import AboutTimeline from '../components/AboutSections/AboutTimeline';
import MissionVision from '../components/AboutSections/MissionVision';
import AboutExperts from '../components/AboutSections/AboutExperts';
import WhyChooseUs from '../components/AboutSections/WhyChooseUs';
import CompanyStats from '../components/AboutSections/CompanyStats';
import TechInnovation from '../components/AboutSections/TechInnovation';
import CoreValues from '../components/AboutSections/CoreValues';
import AboutTestimonials from '../components/AboutSections/AboutTestimonials';
import AboutCTA from '../components/AboutSections/AboutCTA';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const About = () => {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    // Smooth scroll reveal for all sections
    const sections = document.querySelectorAll('section');
    sections.forEach((section) => {
      gsap.fromTo(section, 
        { opacity: 0, y: 50 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1, 
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 20%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });

    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-primary text-white"
    >
      <AboutHero />
      <CompanyStats />
      <AboutTimeline />
      <MissionVision />
      <WhyChooseUs />
      <AboutExperts />
      <TechInnovation />
      <CoreValues />
      <AboutTestimonials />
      <AboutCTA />
    </motion.main>
  );
};

export default About;
