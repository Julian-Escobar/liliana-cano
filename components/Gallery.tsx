
import React from 'react';
import { DRESSES } from '../constants';

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h3 className="text-4xl md:text-6xl font-light mb-6 serif">הקולקציות שלנו</h3>
        <div className="w-24 h-px bg-stone-300 mx-auto"></div>
        <p className="mt-8 text-stone-600 text-xl md:text-2xl max-w-3xl mx-auto italic serif leading-relaxed">
          "שמלות כלה בעיצוב אישי, המשלבות מסורת של אומנות עם קו מודרני ונקי."
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {DRESSES.map((dress) => (
          <div key={dress.id} className="group cursor-pointer overflow-hidden relative aspect-[3/4] bg-stone-50 shadow-sm">
            <img 
              src={dress.url} 
              alt={dress.title}
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/40 transition-all duration-700 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 backdrop-blur-[2px]">
              <span className="text-white text-xl md:text-2xl uppercase tracking-widest border-b border-white pb-2 translate-y-6 group-hover:translate-y-0 transition-transform duration-700 font-light">
                {dress.title}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
