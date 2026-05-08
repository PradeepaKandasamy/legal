import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import LawyersHero from '../components/LawyersSections/LawyersHero';
import FeaturedLawyers from '../components/LawyersSections/FeaturedLawyers';
import LawyerSpotlight from '../components/LawyersSections/LawyerSpotlight';
import HallOfJustice from '../components/LawyersSections/HallOfJustice';
import LawyerBooking from '../components/LawyersSections/LawyerBooking';
import CompanyStats from '../components/AboutSections/CompanyStats';
import ServicesGrid from '../components/ServicesSections/ServicesGrid';
import AboutTestimonials from '../components/AboutSections/AboutTestimonials';
import AboutCTA from '../components/AboutSections/AboutCTA';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Lawyers = () => {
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
          duration: 1.2, 
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            end: 'top 15%',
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
      <LawyersHero />
      <CompanyStats />
      <FeaturedLawyers />
      <LawyerSpotlight />
      <div className="bg-navy-900">
        <ServicesGrid />
      </div>
      <HallOfJustice />
      <LawyerBooking />
      <AboutTestimonials />
      <AboutCTA />
    </motion.main>
  );
};

export default Lawyers;
