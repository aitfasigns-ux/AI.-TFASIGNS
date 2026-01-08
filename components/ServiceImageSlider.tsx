
import React, { useState, useEffect } from 'react';

interface ServiceImageSliderProps {
  images: string[];
  height?: string;
}

const ServiceImageSlider: React.FC<ServiceImageSliderProps> = ({ images, height = "h-64" }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images]);

  if (!images || images.length === 0) {
    return (
      <div className={`w-full ${height} bg-slate-100 flex items-center justify-center`}>
        <span className="text-slate-300 font-black text-[10px] uppercase tracking-widest">No Image Available</span>
      </div>
    );
  }

  return (
    <div className={`relative w-full ${height} overflow-hidden group/slider`}>
      {images.map((img, idx) => (
        <img
          key={idx}
          src={img}
          alt={`Expertise view ${idx + 1}`}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 transform ${
            idx === currentIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
          }`}
        />
      ))}
      
      {images.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
          {images.map((_, idx) => (
            <div
              key={idx}
              className={`h-1 rounded-full transition-all duration-500 ${
                idx === currentIndex ? 'w-6 bg-white shadow-lg' : 'w-2 bg-white/40'
              }`}
            />
          ))}
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover/slider:opacity-40 transition-opacity"></div>
    </div>
  );
};

export default ServiceImageSlider;
