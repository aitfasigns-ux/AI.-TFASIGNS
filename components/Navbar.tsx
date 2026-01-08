
import React, { useState, useEffect } from 'react';
import { Page } from '../types';

interface NavbarProps {
  logoUrl: string;
  phone: string;
  onAdminClick: () => void;
  onNavigate: (page: Page) => void;
  currentPage: Page;
}

const Navbar: React.FC<NavbarProps> = ({ logoUrl, phone, onAdminClick, onNavigate, currentPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (!isMenuOpen) {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
    }
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    document.body.classList.remove('no-scroll');
  };

  const navigateTo = (page: Page) => {
    onNavigate(page);
    closeMenu();
  };

  const navLinks: { name: string; id: Page }[] = [
    { name: 'Services', id: 'services' },
    { name: 'Portfolio', id: 'portfolio' },
    { name: 'Contact Us', id: 'contact' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-[60] transition-all duration-300 ${
        isScrolled || isMenuOpen ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <button onClick={() => navigateTo('home')} className="flex items-center gap-4 hover:opacity-80 transition focus:outline-none">
            <img src={logoUrl} alt="TFA Signs" className="h-8 md:h-10 object-contain max-w-[200px]" />
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <button 
                key={link.id} 
                onClick={() => navigateTo(link.id)}
                className={`text-xs font-black uppercase tracking-widest transition border-b-2 ${
                  currentPage === link.id 
                    ? 'text-blue-600 border-blue-600' 
                    : 'text-gray-800 border-transparent hover:text-blue-600'
                }`}
              >
                {link.name}
              </button>
            ))}
            <button 
              onClick={() => { onAdminClick(); closeMenu(); }}
              className="text-[10px] font-black bg-gray-100 text-gray-400 hover:text-gray-800 hover:bg-gray-200 px-3 py-1 rounded-full transition uppercase tracking-tighter"
            >
              CMS
            </button>
            <button 
              onClick={() => navigateTo('contact')}
              className="bg-blue-600 text-white px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-gray-950 transition shadow-xl shadow-blue-500/10"
            >
              Free Quote
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-gray-800 p-2 focus:outline-none"
            onClick={toggleMenu}
            aria-label="Toggle Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-[55] bg-white transform transition-transform duration-500 ease-in-out md:hidden ${
        isMenuOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col h-full pt-28 px-10 pb-12">
          <div className="flex flex-col gap-8">
            <button onClick={() => navigateTo('home')} className="text-4xl font-black uppercase tracking-tighter text-left">Home</button>
            {navLinks.map(link => (
              <button 
                key={link.id} 
                onClick={() => navigateTo(link.id)}
                className={`text-4xl font-black uppercase tracking-tighter text-left transition ${
                  currentPage === link.id ? 'text-blue-600' : 'text-gray-900 hover:text-blue-600'
                }`}
              >
                {link.name}
              </button>
            ))}
            <hr className="border-gray-100 my-4" />
            <button 
              onClick={() => { onAdminClick(); closeMenu(); }}
              className="text-left text-xs font-black uppercase tracking-widest text-gray-400 hover:text-gray-900"
            >
              Admin CMS Portal
            </button>
          </div>
          
          <div className="mt-auto">
            <button 
              onClick={() => navigateTo('contact')}
              className="block w-full text-center bg-blue-600 text-white py-6 rounded-3xl font-black text-lg uppercase tracking-widest shadow-2xl shadow-blue-500/20 active:scale-95 transition-all"
            >
              Get Free Quote
            </button>
            <div className="mt-10 text-center text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] leading-loose">
              TFA Signs Chicago <br/>
              5500 N Kedzie Ave • {phone}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
