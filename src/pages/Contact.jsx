import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import ContactHero from '../components/ContactSections/ContactHero';
import ContactForm from '../components/ContactSections/ContactForm';
import OfficeLocations from '../components/ContactSections/OfficeLocations';
import EmergencyHelp from '../components/ContactSections/EmergencyHelp';
import ServicesGrid from '../components/ServicesSections/ServicesGrid';
import AIAssistant from '../components/AIAssistant';
import LawyerBooking from '../components/LawyersSections/LawyerBooking';
import SecurityPrivacy from '../components/TrackingSections/SecurityPrivacy';
import AboutTestimonials from '../components/AboutSections/AboutTestimonials';
import AboutCTA from '../components/AboutSections/AboutCTA';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Contact = () => {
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
      <ContactHero />
      <ContactForm />
      
      <div className="bg-navy-900">
        <ServicesGrid />
      </div>

      <AIAssistant />
      <OfficeLocations />
      <LawyerBooking />
      <SecurityPrivacy />
      <EmergencyHelp />
      <AboutTestimonials />
      <AboutCTA />
    </motion.main>
  );
};

export default Contact;
