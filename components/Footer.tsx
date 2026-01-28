
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-2xl font-bold gradient-text tracking-tighter">
          SRIRAM.
        </div>
        
        <p className="text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} Sriram. Built with React & Tailwind CSS.
        </p>

        <div className="flex items-center gap-6">
          <a href="#home" className="text-slate-400 hover:text-white text-xs uppercase tracking-widest transition-colors">Top</a>
          <a href="#about" className="text-slate-400 hover:text-white text-xs uppercase tracking-widest transition-colors">About</a>
          <a href="#projects" className="text-slate-400 hover:text-white text-xs uppercase tracking-widest transition-colors">Works</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
