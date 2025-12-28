
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import BookBanner from './components/BookBanner';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        
        {/* Intro text matching the reference image style */}
        <section id="about" className="py-32 px-6 bg-white">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-2xl md:text-3xl text-stone-500 font-light italic leading-relaxed serif px-4 md:px-12 animate-fade-in-up">
              הכלה של ליליאנה קאנו מוכנה לחגוג את היום הזוהר ביותר בחייה בסטייל, עם שמלת כלה ייחודית ואביזרים מדהימים שנבחרו בקפידה עבורך.
            </h2>
            <div className="pt-8">
              <a href="#gallery" className="text-xs uppercase tracking-[0.4em] text-stone-900 font-semibold hover:opacity-60 transition-opacity border-b border-stone-200 pb-2">
                גלי את הסיפור שלנו
              </a>
            </div>
          </div>
        </section>

        <Gallery />
        <BookBanner />
        <Testimonials />
        
        {/* Call to action section */}
        <section className="relative py-32 bg-stone-900 text-white text-center overflow-hidden">
           <img 
            src="https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&q=80&w=1920" 
            alt="Appointment Background"
            className="absolute inset-0 w-full h-full object-cover opacity-25 filter grayscale scale-105"
            loading="lazy"
          />
          <div className="relative z-10 space-y-6">
            <h3 className="text-4xl md:text-6xl font-light serif italic">בואי למצוא את השמלה שלך</h3>
            <p className="text-stone-300 tracking-widest text-sm uppercase font-light">תיאום פגישת ייעוץ אישית בסטודיו</p>
            <button className="mt-8 px-12 py-4 bg-white text-stone-900 text-sm font-semibold uppercase tracking-widest hover:bg-stone-200 transition-all duration-300 hover:scale-105 shadow-xl">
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
