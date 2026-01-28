
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative aspect-square md:aspect-video rounded-2xl overflow-hidden bg-slate-800 border border-white/10">
               <img src="https://picsum.photos/800/600" alt="Sriram working" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />
               <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
               <div className="absolute bottom-6 left-6">
                  <p className="text-emerald-400 font-bold text-xl">Learning & Building</p>
                  <p className="text-slate-400 text-sm">NPR College of Engineering, Dindigul</p>
               </div>
            </div>
          </div>

          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
              A Passionate <span className="text-emerald-400">Builder</span> from Tamil Nadu
            </h2>
            <p className="text-slate-400 leading-relaxed mb-6 text-lg">
              Currently pursuing my B.Tech in Artificial Intelligence and Data Science at NPR College of Engineering. My journey is fueled by a dual fascination for creating seamless user experiences and extracting insights from complex data.
            </p>
            <p className="text-slate-400 leading-relaxed mb-8 text-lg">
              I specialize in the <span className="text-white font-medium underline decoration-emerald-500/50">MERN Stack</span> for full-stack development and leverage my <span className="text-white font-medium underline decoration-blue-500/50">Data Science</span> skills to build intelligent, data-driven applications. I love automation tools like n8n and exploring the latest in LLMs via Google AI Studio.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="p-4 rounded-xl glass">
                <h4 className="text-white font-bold text-2xl mb-1">MERN</h4>
                <p className="text-slate-500 text-sm uppercase tracking-wider">Development</p>
              </div>
              <div className="p-4 rounded-xl glass">
                <h4 className="text-white font-bold text-2xl mb-1">Data Sc.</h4>
                <p className="text-slate-500 text-sm uppercase tracking-wider">Analysis</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
