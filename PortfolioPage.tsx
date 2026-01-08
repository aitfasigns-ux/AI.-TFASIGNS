
import React, { useState } from 'react';
import { SiteContent, GalleryItem, Category } from './types';

interface PortfolioPageProps {
  content: SiteContent;
  gallery: GalleryItem[];
}

const PortfolioPage: React.FC<PortfolioPageProps> = ({ content, gallery }) => {
  const [filter, setFilter] = useState<Category>(Category.ALL);

  const filteredGallery = filter === Category.ALL 
    ? gallery 
    : gallery.filter(item => item.category === filter);

  return (
    <div className="bg-gray-950 text-white">
      <header className="py-20 border-b border-white/5 bg-gray-900">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter">{content.portfolioHeading}</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">{content.portfolioSubheading}</p>
          
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {Object.values(Category).map(c => (
              <button 
                key={c}
                onClick={() => setFilter(c)}
                className={`px-8 py-3 rounded-full text-sm font-bold transition-all border ${
                  filter === c 
                    ? 'bg-blue-600 border-blue-600 text-white scale-105 shadow-xl shadow-blue-500/20' 
                    : 'bg-white/5 border-white/10 text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </header>

      <section className="py-20 min-h-screen">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredGallery.map((item) => (
              <article key={item.id} className="group relative aspect-square overflow-hidden rounded-[2.5rem] bg-gray-900 border border-white/5">
                <img 
                  src={item.url} 
                  alt={item.title} 
                  loading="lazy"
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-900/10 to-transparent opacity-90 flex flex-col justify-end p-10 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-blue-500 font-black uppercase tracking-[0.2em] text-[10px] mb-3">{item.category}</span>
                  <h3 className="text-3xl font-bold leading-tight">{item.title}</h3>
                </div>
              </article>
            ))}
          </div>
          
          {filteredGallery.length === 0 && (
            <div className="text-center py-40">
              <p className="text-2xl text-gray-500 font-bold">No projects found in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      <section className="py-20 border-t border-white/5">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gray-400 mb-6">Want to see more of our work?</p>
          <div className="flex justify-center gap-8 text-2xl font-black">
            <a href="#" className="hover:text-blue-500 transition">INSTAGRAM</a>
            <a href="#" className="hover:text-blue-500 transition">FACEBOOK</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PortfolioPage;
