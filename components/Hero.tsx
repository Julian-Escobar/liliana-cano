
import React from 'react';

const Hero: React.FC = () => {
  // Desktop image (current)
  const desktopHeroImage = "https://lh3.googleusercontent.com/d/1atbrI4jqwrxHXNEhb2LUBYCfVWOGpB38";
  // Mobile image (new)
  const mobileHeroImage = "https://lh3.googleusercontent.com/d/1aiOR-jsUq2pNojkKD45dfn1mrBm0w8rp";

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden pt-20 bg-[#3a46a6]">
      <div className="absolute inset-0 z-0">
        {/* Desktop Image: hidden on mobile, block on md and up */}
        <img 
          src={desktopHeroImage} 
          alt="Liliana Cano Studio Hero Desktop"
          className="hidden md:block w-full h-full object-cover object-center"
          loading="eager"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1581375074612-d1fd0e661aeb?auto=format&fit=crop&q=80&w=1920";
          }}
        />
        {/* Mobile Image: block on mobile, hidden on md and up */}
        <img 
          src={mobileHeroImage} 
          alt="Liliana Cano Studio Hero Mobile"
          className="block md:hidden w-full h-full object-cover object-center"
          loading="eager"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1581375074612-d1fd0e661aeb?auto=format&fit=crop&q=80&w=1920";
          }}
        />
        {/* Darker overlay for better text contrast */}
        <div className="absolute inset-0 bg-black/30"></div>
      </div>
      
      <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
        <p className="uppercase tracking-[0.5em] text-[10px] md:text-xs mb-6 animate-fade-in-up delay-200 opacity-90 font-light drop-shadow-md">
          היופי שבפשטות
        </p>
        <h2 className="text-5xl md:text-9xl font-normal mb-10 serif animate-fade-in-up delay-400 drop-shadow-lg tracking-tight">
          Liliana Cano Studio
        </h2>
        <div className="animate-fade-in-up delay-600">
          <a 
            href="#gallery" 
            className="inline-block px-10 py-3 border border-white/40 bg-white/10 backdrop-blur-[2px] text-white hover:bg-white hover:text-stone-900 transition-all duration-500 text-[10px] tracking-[0.3em] uppercase font-medium shadow-lg"
          >
            גלי את הקולקציה
          </a>
        </div>
      </div>
      
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce opacity-60">
        <div className="w-px h-16 bg-white shadow-sm"></div>
      </div>
    </section>
  );
};

export default Hero;
