import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Mic, Sparkles, MessageSquare } from 'lucide-react';

const AIAssistant = () => {
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Greetings. I am LEXI, your AI legal assistant. How can I help you navigate the legal landscape today?' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { role: 'user', text: input }]);
    setInput('');
    
    // Simulate bot response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'bot', 
        text: "I've analyzed your query. While I can provide preliminary guidance, I recommend booking a session with our Senior Partners for specific legal advice." 
      }]);
    }, 1000);
  };

  const suggestions = [
    "How do I start a business?",
    "What are my rights in a divorce?",
    "Cybersecurity law compliance",
    "Patent filing process"
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-primary">
      {/* Background Decorative */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center">
              <Bot className="text-gold" />
            </div>
            <span className="text-gold font-bold uppercase tracking-[0.2em] text-sm">Next-Gen Intelligence</span>
          </div>

          <h2 className="text-5xl md:text-6xl font-bold leading-tight">
            Meet <span className="text-gradient-gold italic">LEXI</span>, <br />
            Your AI Legal Ally.
          </h2>

          <p className="text-white/60 text-lg leading-relaxed">
            Get instant answers to complex legal questions, document summaries, and case preliminary analysis using our proprietary legal-trained neural network.
          </p>

          <div className="flex flex-wrap gap-3">
            {suggestions.map((s, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.05 }}
                className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs text-white/70 hover:border-gold hover:text-gold transition-all"
                onClick={() => setInput(s)}
              >
                {s}
              </motion.button>
            ))}
          </div>

          <div className="flex items-center gap-8 pt-8 border-t border-white/10">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-primary bg-navy-800 overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="user" />
                </div>
              ))}
            </div>
            <p className="text-sm text-white/40"><span className="text-white font-bold">2.4k+</span> users consulted today</p>
          </div>
        </div>

        {/* Chat Interface */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="glass-card flex flex-col h-[600px] shadow-2xl relative overflow-hidden"
        >
          {/* Chat Header */}
          <div className="p-6 border-b border-white/10 bg-white/5 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-navy-700 flex items-center justify-center border border-gold/30">
                  <Bot className="text-gold" />
                </div>
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-navy-800" />
              </div>
              <div>
                <h4 className="font-bold">LEXI Assistant</h4>
                <p className="text-[10px] text-emerald-500 uppercase tracking-widest font-bold">Online • Powered by GPT-4L</p>
              </div>
            </div>
            <Sparkles className="text-gold animate-pulse" />
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
            <AnimatePresence>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${msg.role === 'user' ? 'bg-gold' : 'bg-navy-700'}`}>
                      {msg.role === 'user' ? <User size={14} className="text-primary" /> : <Bot size={14} className="text-gold" />}
                    </div>
                    <div className={`p-4 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-gold text-primary font-medium rounded-tr-none' : 'bg-white/5 border border-white/10 rounded-tl-none'}`}>
                      {msg.text}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Input Area */}
          <div className="p-6 border-t border-white/10 bg-white/5">
            <div className="relative flex items-center">
              <input
                type="text"
                placeholder="Ask your legal question..."
                className="w-full bg-navy-800/50 border border-white/10 rounded-full py-4 px-6 pr-24 outline-none focus:border-gold transition-colors"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              />
              <div className="absolute right-2 flex gap-1">
                <button className="p-2 text-white/40 hover:text-gold transition-colors">
                  <Mic size={20} />
                </button>
                <button
                  onClick={handleSend}
                  className="bg-gold p-3 rounded-full text-primary hover:bg-gold-light transition-colors"
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AIAssistant;
