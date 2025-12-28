
import React from 'react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-white px-6">
      <div className="max-w-5xl mx-auto">
        <h3 className="text-3xl text-center font-light mb-16 serif italic">כלות מספרות</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="text-center group">
              <div className="flex justify-center mb-6">
                {[...Array(t.stars)].map((_, i) => (
                  <span key={i} className="text-amber-400 text-lg">★</span>
                ))}
              </div>
              <p className="text-stone-600 mb-8 italic text-lg leading-relaxed font-light">
                "{t.content}"
              </p>
              <div className="w-8 h-px bg-stone-200 mx-auto mb-4"></div>
              <h4 className="uppercase tracking-widest text-xs font-semibold text-stone-900">{t.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
