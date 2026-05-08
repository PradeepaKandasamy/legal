import React from 'react';
import { motion } from 'framer-motion';
import { FileUp, FileText, Download, CheckCircle, Shield, Search } from 'lucide-react';

const documents = [
  { name: 'Initial_Complaint.pdf', date: 'May 02, 2026', size: '2.4 MB', status: 'verified' },
  { name: 'Evidence_Pack_A.zip', date: 'May 05, 2026', size: '15.8 MB', status: 'pending' },
  { name: 'Court_Order_01.pdf', date: 'May 07, 2026', size: '1.1 MB', status: 'verified' }
];

const DocumentManagement = () => {
  return (
    <section className="py-24 bg-navy-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-12">
            <div className="space-y-4">
              <span className="text-gold font-bold uppercase tracking-[0.4em] text-xs">Secure Vault</span>
              <h2 className="text-4xl md:text-5xl font-bold">Document <span className="text-gradient-gold italic">Management.</span></h2>
              <p className="text-white/60 text-lg leading-relaxed">
                All legal artifacts are stored in our high-security quantum vault, featuring end-to-end encryption and real-time verification logs.
              </p>
            </div>

            <div className="space-y-6">
              {[
                { icon: Shield, title: 'AES-256 Encryption', desc: 'Bank-grade security for every file.' },
                { icon: Search, title: 'Smart Audit Trail', desc: 'Track every download and access attempt.' },
                { icon: CheckCircle, title: 'Instant Verification', desc: 'Automatic legal authenticity checks.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-primary transition-all">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold">{item.title}</h4>
                    <p className="text-white/40 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Secure Vault Interface */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="glass-card p-10 border-white/10 shadow-2xl relative"
          >
            {/* Drag & Drop Area */}
            <div className="border-2 border-dashed border-gold/30 rounded-[32px] p-12 text-center group hover:border-gold transition-colors cursor-pointer mb-10 bg-gold/5">
              <div className="w-16 h-16 rounded-full bg-gold/10 mx-auto flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <FileUp className="text-gold" size={32} />
              </div>
              <h4 className="text-xl font-bold mb-2">Drop New Evidence</h4>
              <p className="text-white/40 text-xs font-medium uppercase tracking-widest">Supports PDF, ZIP, DOCX (Max 100MB)</p>
            </div>

            <div className="space-y-4">
              <h5 className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-6">Recent Artifacts</h5>
              {documents.map((doc, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-navy-800 flex items-center justify-center text-gold">
                      <FileText size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-bold group-hover:text-gold transition-colors">{doc.name}</p>
                      <p className="text-[10px] text-white/20 uppercase tracking-tighter">{doc.date} • {doc.size}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`text-[8px] font-bold uppercase tracking-widest px-2 py-1 rounded-full ${
                      doc.status === 'verified' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-gold/10 text-gold'
                    }`}>
                      {doc.status}
                    </span>
                    <button className="text-white/20 hover:text-gold transition-colors">
                      <Download size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-white/5 flex justify-between items-center">
              <div className="flex -space-x-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-primary bg-navy-800 flex items-center justify-center text-[10px] font-bold">
                    {i}
                  </div>
                ))}
                <div className="w-8 h-8 rounded-full border-2 border-primary bg-gold text-primary flex items-center justify-center text-[10px] font-bold">
                  +2
                </div>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">5 Total Verified Docs</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DocumentManagement;
