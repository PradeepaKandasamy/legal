import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import TrackingHero from '../components/TrackingSections/TrackingHero';
import MainDashboard from '../components/TrackingSections/MainDashboard';
import DocumentManagement from '../components/TrackingSections/DocumentManagement';
import AnalyticsInsights from '../components/TrackingSections/AnalyticsInsights';
import SecurityPrivacy from '../components/TrackingSections/SecurityPrivacy';
import ClientCommunication from '../components/TrackingSections/ClientCommunication';
import CaseTracking from '../components/CaseTracking';
import AIAssistant from '../components/AIAssistant';
import AboutExperts from '../components/AboutSections/AboutExperts';
import AboutCTA from '../components/AboutSections/AboutCTA';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Tracking = () => {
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
      <TrackingHero />
      <MainDashboard />
      
      {/* Reusing CaseTracking as the detailed timeline section */}
      <CaseTracking />
      
      <DocumentManagement />
      
      <div className="bg-navy-900">
        <AIAssistant />
      </div>

      <AnalyticsInsights />
      <AboutExperts />
      <SecurityPrivacy />
      <ClientCommunication />
      <AboutCTA />
    </motion.main>
  );
};

export default Tracking;
