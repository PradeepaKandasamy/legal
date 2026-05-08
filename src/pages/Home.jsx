import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import LawyerShowcase from '../components/LawyerShowcase';
import AIAssistant from '../components/AIAssistant';
import CaseTracking from '../components/CaseTracking';
import Testimonials from '../components/Testimonials';
import LegalBlog from '../components/LegalBlog';
import Contact from '../components/Contact';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-primary"
    >
      <Hero />
      <Services />
      <LawyerShowcase />
      <AIAssistant />
      <CaseTracking />
      <Testimonials />
      <LegalBlog />
      <Contact />
    </motion.div>
  );
};

export default Home;
