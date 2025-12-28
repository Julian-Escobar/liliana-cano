
import React from 'react';

const Hero: React.FC = () => {
  // קישור ה-Drive שסיפקת
  const heroImage = "https://lh3.googleusercontent.com/d/1atbrI4jqwrxHXNEhb2LUBYCfVWOGpB38";

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden pt-20 bg-stone-100">
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Liliana Cano Studio Hero"
          className="w-full h-full object-cover object-left md:object-center"
          loading="eager"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1581375074612-d1fd0e661aeb?auto=format&fit=crop&q=80&w=1920";
          }}
        />
        {/* פילטר כהה לשיפור קריאות הטקסט */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>
      
      <div className="relative z-10 text-center text-white px-6 max-w-5xl mx-auto">
        <p className="uppercase tracking-[0.5em] text-sm md:text-lg mb-8 animate-fade-in-up delay-200 opacity-90 font-light drop-shadow-md">
          היופי שבפשטות
        </p>
        <h2 className="text-6xl md:text-9xl font-normal mb-12 serif animate-fade-in-up delay-400 drop-shadow-lg tracking-tight">
          Liliana Cano Studio
        </h2>
        <div className="animate-fade-in-up delay-600">
          <a 
            href="#gallery" 
            className="inline-block px-14 py-4 border border-white/50 bg-white/10 backdrop-blur-[4px] text-white hover:bg-white hover:text-stone-900 transition-all duration-500 text-base md:text-lg tracking-[0.3em] uppercase font-semibold shadow-2xl"
          >
            גלי את הקולקציה
          </a>
        </div>
      </div>
      
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce opacity-70">
        <div className="w-px h-20 bg-white shadow-lg"></div>
      </div>
    </section>
  );
};

export default Hero;
