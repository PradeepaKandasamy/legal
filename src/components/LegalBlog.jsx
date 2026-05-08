import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

const posts = [
  {
    title: 'The Impact of AI on Corporate Law Compliance',
    category: 'Legal Tech',
    date: 'May 12, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=600'
  },
  {
    title: 'Navigating Cross-Border Property Acquisitions',
    category: 'Real Estate',
    date: 'May 08, 2026',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=600'
  },
  {
    title: 'Cybersecurity Regulations: What You Need to Know',
    category: 'Cyber Law',
    date: 'May 05, 2026',
    readTime: '12 min read',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600'
  }
];

const LegalBlog = () => {
  return (
    <section className="py-24 bg-navy-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-16 gap-8">
          <div className="space-y-4">
            <span className="text-gold font-bold uppercase tracking-[0.3em] text-xs">Legal Insights</span>
            <h2 className="text-4xl md:text-5xl font-bold">Latest from <span className="text-gradient-gold">Our Journal.</span></h2>
          </div>
          <button className="text-gold font-bold flex items-center gap-2 hover:translate-x-2 transition-transform">
            View All Articles <ArrowRight size={20} />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative h-64 mb-6 rounded-2xl overflow-hidden border border-white/10">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute top-4 left-4 px-3 py-1 bg-gold text-primary text-[10px] font-bold uppercase rounded-full">
                  {post.category}
                </div>
              </div>
              
              <div className="flex gap-4 text-xs text-white/40 mb-4 font-medium uppercase tracking-widest">
                <div className="flex items-center gap-1"><Calendar size={14} className="text-gold" /> {post.date}</div>
                <div className="flex items-center gap-1"><Clock size={14} className="text-gold" /> {post.readTime}</div>
              </div>

              <h3 className="text-2xl font-bold mb-4 group-hover:text-gold transition-colors leading-tight">
                {post.title}
              </h3>

              <div className="w-full h-px bg-white/10 mt-6 relative overflow-hidden">
                <motion.div
                  initial={{ x: '-100%' }}
                  whileInView={{ x: '100%' }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 bg-gold"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LegalBlog;
