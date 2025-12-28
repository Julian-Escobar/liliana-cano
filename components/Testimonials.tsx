
import React from 'react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-32 bg-stone-50/50 px-6">
      <div className="max-w-6xl mx-auto">
        <h3 className="text-4xl text-center font-light mb-20 serif italic">כלות מספרות</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="text-center group bg-white p-10 shadow-sm border border-stone-100">
              <div className="flex justify-center mb-8">
                {[...Array(t.stars)].map((_, i) => (
                  <span key={i} className="text-amber-400 text-2xl mx-0.5">★</span>
                ))}
              </div>
              <p className="text-stone-600 mb-10 italic text-xl md:text-2xl leading-relaxed font-light serif">
                "{t.content}"
              </p>
              <div className="w-12 h-px bg-stone-300 mx-auto mb-6"></div>
              <h4 className="uppercase tracking-[0.2em] text-base md:text-lg font-bold text-stone-900">{t.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
