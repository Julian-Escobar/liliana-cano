
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import BookBanner from './components/BookBanner';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen selection:bg-stone-200 selection:text-stone-900">
      <Navbar />
      <main>
        <Hero />
        
        {/* סקשן אודות קצר עם טקסט מוגדל */}
        <section id="about" className="py-40 px-6 bg-white">
          <div className="max-w-5xl mx-auto text-center space-y-12">
            <h2 className="text-3xl md:text-5xl text-stone-600 font-light italic leading-[1.6] serif px-4 md:px-12 animate-fade-in-up">
              הכלה של ליליאנה קאנו מוכנה לחגוג את היום הזוהר ביותר בחייה בסטייל, עם שמלת כלה ייחודית ואביזרים מדהימים שנבחרו בקפידה עבורך.
            </h2>
            <div className="pt-10">
              <a href="#gallery" className="text-base md:text-xl uppercase tracking-[0.3em] text-stone-900 font-bold hover:opacity-60 transition-opacity border-b-2 border-stone-900 pb-3">
                גלי את הסיפור שלנו
              </a>
            </div>
          </div>
        </section>

        <Gallery />
        <BookBanner />
        <Testimonials />
        
        {/* סקשן קריאה לפעולה עם טקסט נגיש */}
        <section className="relative py-48 bg-stone-900 text-white text-center overflow-hidden">
           <img 
            src="https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&q=80&w=1920" 
            alt="Appointment Background"
            className="absolute inset-0 w-full h-full object-cover opacity-20 filter grayscale scale-110 pointer-events-none"
            loading="lazy"
          />
          <div className="relative z-10 space-y-10 px-6">
            <h3 className="text-5xl md:text-8xl font-light serif italic">בואי למצוא את השמלה שלך</h3>
            <p className="text-stone-300 tracking-[0.3em] text-lg md:text-2xl uppercase font-light">תיאום פגישת ייעוץ אישית בסטודיו</p>
            <button className="mt-12 px-16 py-6 bg-white text-stone-900 text-base md:text-lg font-bold uppercase tracking-[0.2em] hover:bg-stone-200 transition-all duration-300 hover:scale-105 shadow-2xl">
              תיאום פגישה
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
