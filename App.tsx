
import React, { useState, useEffect, useRef } from 'react';
import { storageService } from './services/storage';
import { SiteContent, GalleryItem, Category, Page } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AIConsultant from './components/AIConsultant';
import AdminPortal from './components/AdminPortal';
import ServicesPage from './ServicesPage';
import PortfolioPage from './PortfolioPage';
import ContactPage from './ContactPage';
import PrivacyPolicyPage from './PrivacyPolicyPage';
import TermsConditionsPage from './TermsConditionsPage';
import ServiceImageSlider from './components/ServiceImageSlider';

export const RevealOnScroll: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${isVisible ? 'active' : ''}`}>
      {children}
    </div>
  );
};

const App: React.FC = () => {
  const [content, setContent] = useState<SiteContent>(storageService.getContent());
  const [gallery, setGallery] = useState<GalleryItem[]>(storageService.getGallery());
  const [showAdmin, setShowAdmin] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [lastUpdate, setLastUpdate] = useState(Date.now());

  // SEO & AI Optimization Effect
  useEffect(() => {
    document.title = content.metaTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', content.metaDescription);
    
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) metaKeywords.setAttribute('content', content.keywords);

    window.scrollTo(0, 0);
  }, [content, currentPage, lastUpdate]);

  const refreshData = () => {
    const freshContent = storageService.getContent();
    const freshGallery = storageService.getGallery();
    
    setContent(freshContent);
    setGallery(freshGallery);
    setLastUpdate(Date.now());
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'services':
        return <ServicesPage content={content} onNavigate={setCurrentPage} />;
      case 'portfolio':
        return <PortfolioPage content={content} gallery={gallery} />;
      case 'contact':
        return <ContactPage content={content} />;
      case 'privacy':
        return <PrivacyPolicyPage content={content} />;
      case 'terms':
        return <TermsConditionsPage content={content} />;
      default:
        return (
          <>
            <Hero 
              title={content.heroTitle} 
              subtitle={content.heroSubtitle} 
              phone={content.contactPhone}
              imageUrl={content.heroImageUrl}
            />

            {/* Trusted Industry Partners - Placed below the main banner */}
            <div className="w-full py-10 border-y border-slate-100 bg-white reveal active">
              <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center gap-6 md:gap-16">
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 whitespace-nowrap">Trusted Industry Partners</p>
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-10 md:gap-14 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700 text-slate-900">
                    <span className="text-2xl font-black tracking-tighter">DUNKIN</span>
                    <span className="text-2xl font-black tracking-tighter">tropical CAFE</span>
                    <span className="text-2xl font-black tracking-tighter">BandVet</span>
                    <span className="text-2xl font-black tracking-tighter">CLUB Pilates</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Home Services */}
            <section className="py-24 bg-white">
              <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                  <div className="max-w-2xl">
                    <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter">{content.servicesHeading}</h2>
                    <p className="text-gray-500 font-medium text-lg">{content.servicesSubheading}</p>
                  </div>
                  <button onClick={() => setCurrentPage('services')} className="bg-gray-900 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-600 transition-all">Full Capabilities →</button>
                </div>
                <div className="grid md:grid-cols-3 gap-10">
                  {content.services.slice(0, 3).map(s => (
                    <div key={s.id} className="group bg-white rounded-[2.5rem] border-2 border-slate-100 hover:border-blue-500 overflow-hidden hover:shadow-[0_30px_80px_rgba(0,0,0,0.06)] transition-all duration-700 flex flex-col">
                      <div className="h-56 shrink-0 relative">
                        <ServiceImageSlider images={s.images || []} height="h-full" />
                      </div>
                      <div className="p-8">
                        <h3 className="text-2xl font-black mb-3 text-slate-900 group-hover:text-blue-600 transition-colors">{s.title}</h3>
                        <p className="text-gray-500 text-sm leading-relaxed mb-6 font-medium">{s.description}</p>
                        <button 
                          onClick={() => setCurrentPage('services')}
                          className="text-[10px] font-black uppercase tracking-widest text-blue-600 flex items-center gap-2 group/link"
                        >
                          Explore Solutions 
                          <span className="group-hover/link:translate-x-1 transition-transform">→</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Neighborhoods Ticker */}
            <aside className="py-12 bg-blue-600 overflow-hidden whitespace-nowrap border-y-4 border-blue-400">
              <div className="animate-marquee flex items-center">
                {[...content.neighborhoods, ...content.neighborhoods, ...content.neighborhoods, ...content.neighborhoods].map((n, i) => (
                  <span key={i} className="text-white text-3xl font-black italic uppercase mx-12 opacity-80 flex items-center gap-6">
                    {n} <span className="w-3 h-3 bg-white rounded-full"></span>
                  </span>
                ))}
              </div>
            </aside>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-['Inter']" id="top">
      <Navbar 
        logoUrl={content.logoUrl} 
        phone={content.contactPhone}
        onAdminClick={() => setShowAdmin(true)} 
        onNavigate={setCurrentPage}
        currentPage={currentPage}
      />
      
      <main className="flex-grow pt-20 overflow-x-hidden">
        {renderContent()}
      </main>

      <footer className="bg-gray-50 pt-24 pb-12 border-t border-gray-100">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-16 border-b border-gray-200 pb-20">
             <div className="max-w-md">
                <img src={content.logoUrl} alt="TFA Signs" className="h-12 mb-8 max-w-[200px] object-contain cursor-pointer" onClick={() => setCurrentPage('home')} />
                <p className="text-gray-500 font-medium leading-relaxed">{content.aboutText}</p>
             </div>
             <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
               <div className="space-y-4">
                 <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Explore</h4>
                 <div className="flex flex-col gap-3 text-xs font-black uppercase tracking-widest">
                   <button onClick={() => setCurrentPage('services')} className="text-left hover:text-blue-600 transition">Services</button>
                   <button onClick={() => setCurrentPage('portfolio')} className="text-left hover:text-blue-600 transition">Portfolio</button>
                   <button onClick={() => setCurrentPage('contact')} className="text-left hover:text-blue-600 transition">Contact Us</button>
                 </div>
               </div>
               <div className="space-y-4">
                 <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Legal</h4>
                 <div className="flex flex-col gap-3 text-xs font-black uppercase tracking-widest">
                   <button onClick={() => setCurrentPage('privacy')} className="text-left hover:text-blue-600 transition">Privacy Policy</button>
                   <button onClick={() => setCurrentPage('terms')} className="text-left hover:text-blue-600 transition">Terms and Conditions</button>
                 </div>
               </div>
               <div className="space-y-4">
                 <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Office</h4>
                 <p className="text-xs font-bold leading-relaxed max-w-[150px]">{content.address}</p>
               </div>
             </div>
          </div>
          <div className="pt-10 flex flex-col md:flex-row justify-between items-center text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] gap-6 text-center md:text-left">
            <p>© {new Date().getFullYear()} TFA Signs Chicago • Handcrafted in Illinois</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-blue-600 transition">Instagram</a>
              <a href="#" className="hover:text-blue-600 transition">Facebook</a>
            </div>
          </div>
        </div>
      </footer>

      <AIConsultant />
      
      {showAdmin && (
        <AdminPortal 
          content={content} 
          gallery={gallery} 
          onUpdate={refreshData} 
          onClose={() => setShowAdmin(false)} 
        />
      )}
    </div>
  );
};

export default App;
