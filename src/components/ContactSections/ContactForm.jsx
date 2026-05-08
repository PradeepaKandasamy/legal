import React from 'react';
import { motion } from 'framer-motion';
import { Send, FileUp, Mic, Shield, User, Mail, Phone, Briefcase } from 'lucide-react';

const ContactForm = () => {
  return (
    <section className="py-24 bg-primary relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-12">
            <div className="space-y-4">
              <span className="text-gold font-bold uppercase tracking-[0.4em] text-xs">Direct Liaison</span>
              <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                Secure Inquiry <br />
                <span className="text-gradient-gold italic">Interface.</span>
              </h2>
              <p className="text-white/60 text-lg leading-relaxed">
                Submit your legal inquiry through our encrypted portal. Your data is protected by bank-grade security protocols.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: Shield, title: 'Confidential', desc: 'NDA Protected' },
                { icon: Mic, title: 'Voice Support', desc: 'Secure Audio' },
                { icon: FileUp, title: 'Vault Ready', desc: 'Encrypted Docs' },
                { icon: Send, title: 'Priority', desc: 'Fast Response' }
              ].map((item, i) => (
                <div key={i} className="p-6 rounded-3xl bg-white/5 border border-white/5 hover:border-gold/30 transition-all group">
                  <item.icon className="text-gold mb-4 group-hover:scale-110 transition-transform" size={24} />
                  <h4 className="font-bold text-sm mb-1">{item.title}</h4>
                  <p className="text-[10px] text-white/40 uppercase tracking-widest">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Futuristic Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="glass-card p-10 border-white/10 shadow-2xl relative bg-navy-900/40"
          >
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-white/40 flex items-center gap-2">
                    <User size={12} className="text-gold" /> Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 outline-none focus:border-gold transition-colors text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-white/40 flex items-center gap-2">
                    <Mail size={12} className="text-gold" /> Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 outline-none focus:border-gold transition-colors text-sm"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-white/40 flex items-center gap-2">
                    <Phone size={12} className="text-gold" /> Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 outline-none focus:border-gold transition-colors text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-white/40 flex items-center gap-2">
                    <Briefcase size={12} className="text-gold" /> Legal Issue
                  </label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 outline-none focus:border-gold transition-colors text-sm appearance-none cursor-pointer">
                    <option className="bg-navy-900">Corporate Law</option>
                    <option className="bg-navy-900">Criminal Defense</option>
                    <option className="bg-navy-900">Cyber Crime</option>
                    <option className="bg-navy-900">Family Law</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-white/40">Case Description</label>
                <textarea
                  placeholder="Provide a brief overview of your legal situation..."
                  rows="4"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 outline-none focus:border-gold transition-colors text-sm resize-none"
                />
              </div>

              <div className="flex gap-4">
                <button type="button" className="flex-1 p-4 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center gap-3 hover:border-gold/50 transition-all group">
                  <FileUp size={18} className="text-gold group-hover:scale-125 transition-transform" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Attach Files</span>
                </button>
                <button type="button" className="w-14 h-14 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center hover:bg-gold hover:text-primary transition-all group">
                  <Mic size={20} className="group-hover:animate-pulse" />
                </button>
              </div>

              <button className="btn-gold w-full flex items-center justify-center gap-3 group !py-5">
                Dispatch Secure Inquiry
                <Send size={18} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
