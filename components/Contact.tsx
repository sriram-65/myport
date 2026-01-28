
import React from 'react';
import { SOCIAL_LINKS } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="glass rounded-3xl p-8 md:p-16 border border-white/5 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
            <div>
              <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-8 tracking-tighter">
                Let's <span className="gradient-text">Collaborate</span>
              </h2>
              <p className="text-slate-400 text-lg mb-12 leading-relaxed max-w-md">
                Interested in working together or just want to say hi? I'm currently looking for MERN stack and Data Science opportunities!
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl glass border border-white/10 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs uppercase tracking-widest font-bold">Email</p>
                    <p className="text-white font-medium">sriram@example.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl glass border border-white/10 flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs uppercase tracking-widest font-bold">Location</p>
                    <p className="text-white font-medium">Dindigul, Tamil Nadu, IN</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-12 flex gap-4">
                 <a href={SOCIAL_LINKS.github} target="_blank" className="p-3 glass rounded-lg hover:text-emerald-400 transition-colors">GitHub</a>
                 <a href={SOCIAL_LINKS.gfg} target="_blank" className="p-3 glass rounded-lg hover:text-emerald-400 transition-colors">GFG</a>
              </div>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-slate-500 text-xs font-bold uppercase tracking-widest mb-2">Name</label>
                  <input type="text" className="w-full bg-slate-800/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-emerald-500 transition-colors" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-slate-500 text-xs font-bold uppercase tracking-widest mb-2">Email</label>
                  <input type="email" className="w-full bg-slate-800/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-emerald-500 transition-colors" placeholder="john@example.com" />
                </div>
              </div>
              <div>
                <label className="block text-slate-500 text-xs font-bold uppercase tracking-widest mb-2">Subject</label>
                <input type="text" className="w-full bg-slate-800/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-emerald-500 transition-colors" placeholder="Project Inquiry" />
              </div>
              <div>
                <label className="block text-slate-500 text-xs font-bold uppercase tracking-widest mb-2">Message</label>
                <textarea rows={4} className="w-full bg-slate-800/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-emerald-500 transition-colors" placeholder="Your message here..."></textarea>
              </div>
              <button className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl shadow-xl shadow-emerald-500/20 transition-all active:scale-95">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
