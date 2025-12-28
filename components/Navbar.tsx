
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-stone-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        {/* Navigation Links - Right Side (RTL context) */}
        <div className="hidden md:flex items-center space-x-10 space-x-reverse text-sm md:text-base uppercase tracking-[0.15em] text-stone-500 font-medium">
          <a href="#gallery" className="hover:text-stone-900 transition-colors">גלריה</a>
          <a href="#about" className="hover:text-stone-900 transition-colors">אודות</a>
        </div>
        
        {/* Center Logo */}
        <div className="flex-1 flex justify-center">
          <h1 className="text-3xl md:text-4xl font-normal tracking-[0.4em] uppercase text-stone-900 serif">
            LILIANA CANO
          </h1>
        </div>

        {/* Navigation Links - Left Side (RTL context) */}
        <div className="hidden md:flex items-center space-x-10 space-x-reverse text-sm md:text-base uppercase tracking-[0.15em] text-stone-500 font-medium">
          <a href="#testimonials" className="hover:text-stone-900 transition-colors">המלצות</a>
          <a href="#contact" className="hover:text-stone-900 transition-colors font-bold text-stone-950 border border-stone-200 px-4 py-1">תיאום פגישה</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
