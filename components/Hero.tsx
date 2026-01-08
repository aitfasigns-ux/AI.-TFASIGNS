
import React from 'react';

interface HeroProps {
  title: string;
  subtitle: string;
  phone: string;
  imageUrl?: string;
}

const Hero: React.FC<HeroProps> = ({ title, subtitle, phone, imageUrl }) => {
  // Logic to split title for visual emphasis
  const words = title.split(' ');
  const firstPart = words.slice(0, Math.ceil(words.length / 2)).join(' ');
  const secondPart = words.slice(Math.ceil(words.length / 2)).join(' ');

  return (
    <section className="relative min-h-[90vh] flex flex-col overflow-hidden pt-24">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        {imageUrl ? (
          <img 
            src={imageUrl} 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-slate-900"></div>
        )}
        {/* Modern Gradient Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/40 to-transparent"></div>
        <div className="absolute inset-0 bg-slate-950/20"></div>
      </div>
      
      {/* Background Decor - Subtle dots overlay */}
      <div className="absolute inset-0 opacity-[0.1] pointer-events-none z-[1]" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      
      {/* Hero Content Area */}
      <div className="container mx-auto px-6 relative z-10 flex-grow flex flex-col justify-center py-20">
        <div className="max-w-5xl">
          <div className="inline-flex items-center gap-2 bg-blue-600/20 backdrop-blur-md border border-blue-400/30 text-blue-400 px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-8 reveal active">
            <span className="flex h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.8)]"></span>
            Chicago's Premier Signage Authority
          </div>
          
          <h1 className="text-5xl md:text-[7rem] font-black text-white leading-[0.9] mb-6 tracking-tighter reveal active">
            {firstPart} <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-200">
               {secondPart}
            </span>
          </h1>

          <p className="text-xl md:text-3xl text-slate-300 leading-tight mb-12 max-w-2xl font-medium reveal active" style={{ transitionDelay: '0.1s' }}>
            {subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5 reveal active" style={{ transitionDelay: '0.2s' }}>
            <a 
              href="#contact" 
              className="bg-blue-600 text-white px-12 py-6 rounded-[1.5rem] font-black text-lg hover:bg-white hover:text-blue-600 transition-all shadow-2xl shadow-blue-500/30 flex items-center justify-center gap-3 transform hover:-translate-y-1"
            >
              Contact us now
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </a>
            <a 
              href={`tel:${phone.replace(/\D/g,'')}`}
              className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-12 py-6 rounded-[1.5rem] font-black text-lg hover:bg-white hover:text-slate-900 transition-all flex items-center justify-center gap-3 group"
            >
              <svg className="w-6 h-6 group-hover:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              {phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
