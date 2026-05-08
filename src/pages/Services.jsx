import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import ServicesHero from '../components/ServicesSections/ServicesHero';
import ServicesGrid from '../components/ServicesSections/ServicesGrid';
import ServiceShowcase from '../components/ServicesSections/ServiceShowcase';
import ServiceTimeline from '../components/ServicesSections/ServiceTimeline';
import AboutExperts from '../components/AboutSections/AboutExperts';
import AIAssistant from '../components/AIAssistant';
import CaseTracking from '../components/CaseTracking';
import WhyChooseUs from '../components/AboutSections/WhyChooseUs';
import AboutTestimonials from '../components/AboutSections/AboutTestimonials';
import AboutCTA from '../components/AboutSections/AboutCTA';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Services = () => {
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
      <ServicesHero />
      <ServicesGrid />
      <ServiceShowcase />
      <ServiceTimeline />
      
      {/* Reusing premium components for cinematic flow */}
      <AboutExperts />
      
      <div className="bg-navy-900">
        <AIAssistant />
      </div>

      <CaseTracking />
      <WhyChooseUs />
      <AboutTestimonials />
      <AboutCTA />
    </motion.main>
  );
};

export default Services;
