import React from 'react';
import { motion } from 'framer-motion';
import { Scale, Phone, ArrowRight } from 'lucide-react';

const AboutCTA = () => {
  return (
    <section className="py-40 bg-primary relative overflow-hidden">
      {/* Background Cinematic Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gold/5 rounded-full blur-[200px]" />
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-gold/5 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-10"
        >
          <div className="w-20 h-20 bg-gold rounded-3xl mx-auto flex items-center justify-center shadow-gold-glow animate-bounce">
            <Scale className="text-primary w-10 h-10" />
          </div>

          <h2 className="text-5xl md:text-7xl font-bold leading-tight">
            Your Legal Journey <br />
            <span className="text-gradient-gold">Starts Here.</span>
          </h2>

          <p className="text-white/40 max-w-xl mx-auto text-lg italic">
            "Justice is not just a service. It is our commitment to your future."
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(212, 175, 55, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="btn-gold flex items-center justify-center gap-3 px-10 py-5 text-lg"
            >
              Book Consultation <ArrowRight size={20} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-outline flex items-center justify-center gap-3 px-10 py-5 text-lg"
            >
              <Phone size={20} />
              Contact Experts
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Decorative Giant Scales (Simplified CSS/SVG) */}
      <div className="absolute -bottom-40 -right-40 opacity-5 pointer-events-none">
        <Scale size={600} className="text-gold" />
      </div>
      <div className="absolute -bottom-40 -left-40 opacity-5 pointer-events-none">
        <Scale size={600} className="text-gold" />
      </div>
    </section>
  );
};

export default AboutCTA;
