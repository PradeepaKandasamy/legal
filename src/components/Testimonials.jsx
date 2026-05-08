import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'David Sterling',
    role: 'CEO, Sterling Industries',
    text: 'The legal expertise provided was exceptional. Their ability to navigate complex corporate litigation while keeping us updated through their digital portal was a game-changer.',
    image: 'https://i.pravatar.cc/100?img=33'
  },
  {
    name: 'Catherine Vane',
    role: 'Founder, TechPulse',
    text: 'LEXPRO is not just a law firm; they are a strategic partner. Their AI assistant saved us hundreds of hours in preliminary document review.',
    image: 'https://i.pravatar.cc/100?img=44'
  },
  {
    name: 'Robert H. Chen',
    role: 'Real Estate Developer',
    text: 'Integrity and innovation. That is how I would describe Marcus and his team. They handled our property disputes with clinical precision.',
    image: 'https://i.pravatar.cc/100?img=55'
  }
];

const Testimonials = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-primary relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <Quote className="text-gold/20 mx-auto w-20 h-20 mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold">Trusted by <span className="text-gradient-gold italic">Global Leaders.</span></h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="glass-card p-12 text-center"
            >
              <div className="flex justify-center gap-1 mb-8">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} size={18} className="text-gold fill-gold" />)}
              </div>
              
              <p className="text-2xl md:text-3xl font-serif italic mb-10 leading-relaxed text-white/90">
                "{testimonials[index].text}"
              </p>

              <div className="flex flex-col items-center">
                <img
                  src={testimonials[index].image}
                  alt={testimonials[index].name}
                  className="w-16 h-16 rounded-full border-2 border-gold mb-4"
                />
                <h4 className="font-bold text-lg">{testimonials[index].name}</h4>
                <p className="text-gold/60 text-sm uppercase tracking-widest">{testimonials[index].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-20 hidden lg:block">
            <button
              onClick={() => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
              className="p-4 rounded-full bg-white/5 border border-white/10 text-white hover:bg-gold hover:text-primary transition-all"
            >
              <ChevronLeft size={24} />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -right-20 hidden lg:block">
            <button
              onClick={() => setIndex((prev) => (prev + 1) % testimonials.length)}
              className="p-4 rounded-full bg-white/5 border border-white/10 text-white hover:bg-gold hover:text-primary transition-all"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          <div className="flex justify-center gap-3 mt-10">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`w-3 h-3 rounded-full transition-all ${i === index ? 'bg-gold w-8' : 'bg-white/20'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
