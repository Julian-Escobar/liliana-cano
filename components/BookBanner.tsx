
import React from 'react';

const BookBanner: React.FC = () => {
  return (
    <section className="bg-stone-50 py-20 px-6 border-y border-stone-100">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 space-y-6 text-center md:text-right">
          <span className="text-stone-400 uppercase tracking-widest text-xs">חדש בסטודיו</span>
          <h3 className="text-4xl font-light italic serif">The Bridal Book 2024</h3>
          <p className="text-stone-600 leading-relaxed max-w-xl md:ml-0 md:mr-auto">
            אנחנו מזמינים אותך להוריד את קטלוג ההשראות החדש שלנו. 50 עמודים של שמלות, אביזרים וטיפים לתכנון הלוק המושלם ליום הגדול שלך.
          </p>
          <button className="bg-stone-900 text-white px-8 py-3 uppercase text-sm tracking-widest hover:bg-stone-800 transition-colors shadow-lg">
            הורידי את הקטלוג עכשיו
          </button>
        </div>
        <div className="flex-1 w-full max-w-sm">
          <div className="relative group perspective">
            <div className="bg-white p-4 shadow-2xl transition-transform duration-500 group-hover:rotate-3 bg-stone-100">
              <img 
                src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=800" 
                alt="Digital Lookbook" 
                className="w-full h-auto object-cover"
                loading="lazy"
              />
              <div className="mt-4 text-center">
                <p className="text-stone-400 text-xs tracking-[0.3em] uppercase">Liliana Cano Editorial</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookBanner;
