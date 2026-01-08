
import React from 'react';
import { SiteContent, Page } from './types';
import ServiceImageSlider from './components/ServiceImageSlider';

interface ServicesPageProps {
  content: SiteContent;
  onNavigate: (page: Page) => void;
}

const ServicesPage: React.FC<ServicesPageProps> = ({ content, onNavigate }) => {
  return (
    <div className="bg-white">
      <header className="py-24 bg-gray-50 border-b border-gray-100">
        <div className="container mx-auto px-6 text-center">
          <div className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-black uppercase tracking-widest mb-6">
            Our Capabilities
          </div>
          <h1 className="text-5xl md:text-8xl font-black mb-6 tracking-tighter text-slate-950">{content.servicesHeading}</h1>
          <p className="text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed font-medium">{content.servicesSubheading}</p>
        </div>
      </header>

      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            {content.services.map((s) => (
              <div key={s.id} className="group bg-white rounded-[3.5rem] border border-slate-100 hover:border-blue-500 hover:shadow-[0_40px_100px_rgba(0,0,0,0.08)] transition-all duration-700 flex flex-col overflow-hidden">
                <div className="h-80 w-full shrink-0">
                  <ServiceImageSlider images={s.images || []} height="h-full" />
                </div>
                
                <div className="p-12 flex flex-col flex-grow">
                  <div className="flex items-center gap-6 mb-6">
                    <h3 className="text-3xl font-black tracking-tight text-slate-900">{s.title}</h3>
                  </div>
                  
                  <p className="text-slate-500 leading-relaxed mb-10 text-lg flex-grow font-medium">{s.description}</p>
                  
                  <button 
                    onClick={() => onNavigate('contact')}
                    className="w-full bg-slate-900 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-600 transition-all shadow-xl shadow-blue-900/10 flex items-center justify-center gap-4 group/btn"
                  >
                    Discuss {s.title} 
                    <svg className="w-5 h-5 group-hover/btn:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -z-0 opacity-10 pointer-events-none">
          <div className="w-[800px] h-[800px] bg-blue-600 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
        </div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tight">Need something custom?</h2>
          <p className="text-xl md:text-2xl mb-12 text-slate-400 max-w-3xl mx-auto leading-relaxed">Our Chicago workshop handles complex, specialized signage projects. If you have a vision, our engineers and designers can bring it to life.</p>
          <button 
            onClick={() => onNavigate('contact')} 
            className="bg-blue-600 text-white px-14 py-6 rounded-2xl font-black uppercase tracking-widest hover:bg-white hover:text-slate-950 transition-all shadow-2xl shadow-blue-600/20 text-lg"
          >
            Start Your Custom Project
          </button>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
