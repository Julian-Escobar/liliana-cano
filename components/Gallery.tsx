
import React from 'react';
import { DRESSES } from '../constants';

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h3 className="text-3xl md:text-5xl font-light mb-4">הקולקציות שלנו</h3>
        <div className="w-20 h-px bg-stone-300 mx-auto"></div>
        <p className="mt-6 text-stone-500 max-w-2xl mx-auto italic serif">
          "שמלות כלה בעיצוב אישי, המשלבות מסורת של אומנות עם קו מודרני ונקי."
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {DRESSES.map((dress) => (
          <div key={dress.id} className="group cursor-pointer overflow-hidden relative aspect-[3/4] bg-stone-100">
            <img 
              src={dress.url} 
              alt={dress.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/30 transition-all duration-500 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 backdrop-blur-[2px]">
              <span className="text-white text-sm uppercase tracking-widest border-b border-white pb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{dress.title}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
