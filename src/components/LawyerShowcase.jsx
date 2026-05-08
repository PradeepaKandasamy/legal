import React from 'react';
import { motion } from 'framer-motion';
import { Star, Briefcase, Globe, ExternalLink } from 'lucide-react';

const lawyers = [
  {
    name: 'Sarah Montgomery',
    role: 'Senior Corporate Partner',
    experience: '15+ Years',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400',
    specialization: ['M&A', 'Intellectual Property']
  },
  {
    name: 'Marcus Thorne',
    role: 'Criminal Defense Head',
    experience: '20+ Years',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400&h=400',
    specialization: ['Felony Defense', 'Cyber Law']
  },
  {
    name: 'Elena Rodriguez',
    role: 'Family Law Specialist',
    experience: '12+ Years',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400&h=400',
    specialization: ['Divorce', 'Estate Planning']
  }
];

const LawyerCard = ({ lawyer, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative flex flex-col items-center"
    >
      {/* Profile Image with Glow */}
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-gold rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
        <div className="w-48 h-48 rounded-full p-1 bg-gradient-to-tr from-gold to-transparent relative z-10">
          <img
            src={lawyer.image}
            alt={lawyer.name}
            className="w-full h-full rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
          />
        </div>
        {/* Rating Badge */}
        <div className="absolute -bottom-2 right-4 bg-primary border border-gold px-3 py-1 rounded-full flex items-center gap-1 z-20 shadow-lg">
          <Star size={14} className="text-gold fill-gold" />
          <span className="text-sm font-bold">{lawyer.rating}</span>
        </div>
      </div>

      {/* Details */}
      <div className="text-center space-y-2">
        <h3 className="text-2xl font-bold group-hover:text-gold transition-colors">{lawyer.name}</h3>
        <p className="text-gold/80 font-medium text-sm">{lawyer.role}</p>
        <p className="text-white/40 text-xs uppercase tracking-widest">{lawyer.experience} Experience</p>
        
        <div className="flex gap-2 justify-center pt-4">
          {lawyer.specialization.map((spec, i) => (
            <span key={i} className="text-[10px] px-2 py-1 rounded bg-white/5 border border-white/10 text-white/60">
              {spec}
            </span>
          ))}
        </div>

        <div className="flex justify-center gap-4 pt-6 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
          <button className="p-2 rounded-full bg-white/5 border border-white/10 hover:bg-gold hover:text-primary transition-all">
            <Briefcase size={18} />
          </button>
          <button className="p-2 rounded-full bg-white/5 border border-white/10 hover:bg-gold hover:text-primary transition-all">
            <Globe size={18} />
          </button>
          <button className="p-2 rounded-full bg-white/5 border border-white/10 hover:bg-gold hover:text-primary transition-all">
            <ExternalLink size={18} />
          </button>
        </div>

        <button className="btn-outline !py-2 !px-8 mt-6 w-full opacity-0 group-hover:opacity-100 transition-all delay-100">
          Book Appointment
        </button>
      </div>
    </motion.div>
  );
};

const LawyerShowcase = () => {
  return (
    <section className="py-24 bg-navy-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="space-y-4">
            <span className="text-gold font-bold uppercase tracking-[0.3em] text-xs">Our Legal Team</span>
            <h2 className="text-4xl md:text-5xl font-bold max-w-xl leading-tight">
              Defending Your <br />
              Rights with <span className="text-gradient-gold italic">Elite Talent.</span>
            </h2>
          </div>
          <button className="btn-outline">
            View All Partners
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-16">
          {lawyers.map((lawyer, index) => (
            <LawyerCard key={index} lawyer={lawyer} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LawyerShowcase;
