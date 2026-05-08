import React from 'react';
import { Scale, Briefcase, Send, MessageSquare, Globe, Mail, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-navy-900 border-t border-white/10 pt-24 pb-12 relative overflow-hidden">
      {/* Background Particles Decoration */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-2 h-2 bg-gold rounded-full animate-ping" />
        <div className="absolute bottom-40 right-20 w-3 h-3 bg-gold rounded-full animate-pulse" />
        <div className="absolute top-1/2 left-1/3 w-1 h-1 bg-white rounded-full animate-bounce" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gold rounded-xl flex items-center justify-center shadow-gold-glow">
                <Scale className="text-primary w-6 h-6" />
              </div>
              <span className="text-2xl font-serif font-bold tracking-tight">
                LEX<span className="text-gold">PRO</span>
              </span>
            </Link>
            <p className="text-white/40 leading-relaxed">
              Redefining legal services through innovation, integrity, and elite expertise. The future of justice is here.
            </p>
            <div className="flex gap-4">
              {[Briefcase, Send, MessageSquare, Globe].map((Icon, i) => (
                <button key={i} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:text-primary hover:border-gold transition-all duration-300">
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-8 text-lg">Practice Areas</h4>
            <ul className="space-y-4">
              {['Criminal Defense', 'Corporate Law', 'Family Law', 'Intellectual Property', 'Immigration', 'Real Estate'].map((item, i) => (
                <li key={i}>
                  <Link to="/services" className="text-white/40 hover:text-gold transition-colors flex items-center gap-2 group">
                    {item} <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 -translate-y-1 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-8 text-lg">Quick Links</h4>
            <ul className="space-y-4">
              {['About Our Firm', 'Our Legal Team', 'Case Studies', 'Legal Dashboard', 'Privacy Policy', 'Terms of Service'].map((item, i) => (
                <li key={i}>
                  <Link to="/" className="text-white/40 hover:text-gold transition-colors flex items-center gap-2 group">
                    {item} <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 -translate-y-1 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-bold mb-8 text-lg">Newsletter</h4>
            <p className="text-white/40 text-sm">
              Subscribe to get latest legal updates and insights.
            </p>
            <div className="flex gap-2 p-1 border border-white/10 rounded-full bg-white/5 focus-within:border-gold transition-colors">
              <input
                type="email"
                placeholder="email@example.com"
                className="bg-transparent border-none outline-none py-2 px-4 text-sm flex-1"
              />
              <button className="bg-gold p-2 rounded-full text-primary hover:bg-gold-light transition-colors">
                <Mail size={18} />
              </button>
            </div>
            <div className="pt-4">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-500 uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Legal Systems Online
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-white/40 text-sm">
          <p>© 2026 LEXPRO Legal Group. All rights reserved.</p>
          <div className="flex gap-8">
            <span className="hover:text-gold cursor-pointer transition-colors">GDPR Compliant</span>
            <span className="hover:text-gold cursor-pointer transition-colors">Secure SSL</span>
            <span className="hover:text-gold cursor-pointer transition-colors">BAR Certified</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
