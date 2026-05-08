import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'David Sterling',
    role: 'CEO, Sterling Industries',
    text: 'The transition to digital legal services with LEXPRO was seamless. Their efficiency is unmatched.',
    image: 'https://i.pravatar.cc/100?img=33'
  },
  {
    name: 'Catherine Vane',
    role: 'Founder, TechPulse',
    text: 'Finally, a law firm that speaks the language of technology. Truly the future of justice.',
    image: 'https://i.pravatar.cc/100?img=44'
  },
  {
    name: 'Robert H. Chen',
    role: 'Global Developer',
    text: 'Integrity and innovation combined. LEXPRO handled our cross-border disputes perfectly.',
    image: 'https://i.pravatar.cc/100?img=55'
  }
];

const AboutTestimonials = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-32 bg-navy-900 relative overflow-hidden">
      {/* Background Particles */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-gold rounded-full animate-ping" />
        <div className="absolute bottom-1/3 right-1/2 w-2 h-2 bg-gold rounded-full animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <span className="text-gold font-bold uppercase tracking-[0.3em] text-xs">Global Trust</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4">Voices of <span className="text-gradient-gold">Excellence.</span></h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.8 }}
              className="glass-card p-16 text-center border-white/10"
            >
              <Quote className="text-gold/20 mx-auto w-16 h-16 mb-8" />
              
              <div className="flex justify-center gap-1 mb-8">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} className="text-gold fill-gold" />)}
              </div>

              <p className="text-2xl md:text-3xl font-serif italic mb-12 leading-relaxed text-white/90">
                "{testimonials[index].text}"
              </p>

              <div className="flex flex-col items-center">
                <div className="w-20 h-20 rounded-full p-1 bg-gradient-to-tr from-gold to-transparent mb-4">
                  <img
                    src={testimonials[index].image}
                    alt={testimonials[index].name}
                    className="w-full h-full rounded-full object-cover border-2 border-primary"
                  />
                </div>
                <h4 className="font-bold text-xl">{testimonials[index].name}</h4>
                <p className="text-gold/60 text-xs uppercase tracking-widest mt-1">{testimonials[index].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-12">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-1 transition-all duration-500 ${i === index ? 'bg-gold w-12' : 'bg-white/10 w-6 hover:bg-white/30'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutTestimonials;
