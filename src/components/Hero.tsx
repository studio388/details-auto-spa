import React from 'react';

const Hero = () => {
  return (
    <section className="relative h-[85vh] flex items-center justify-center bg-[#121212] text-white overflow-hidden">
      {/* Background image from shared assets */}
      <div className="absolute inset-0 z-0 bg-[url('/images/hero.png')] bg-cover bg-center opacity-50"></div>
      
      {/* Overlay gradient */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-transparent via-[#121212]/30 to-[#121212]"></div>

      <div className="container mx-auto px-4 z-10 text-center">
        <div className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase bg-primary text-white rounded-sm">
          Regina's 5-Star Rated Detailer
        </div>
        <h1 className="text-4xl md:text-7xl font-extrabold mb-6 tracking-tighter uppercase leading-tight font-heading">
          Transforming Regina’s <br />
          <span className="text-primary">Showroom Masterpieces</span>
        </h1>
        <p className="text-lg md:text-2xl text-body-text mb-10 max-w-2xl mx-auto font-body font-medium">
          Premium auto detailing in Regina, SK. We bring back that new-car feeling with meticulous interior and exterior care.
        </p>
        <div className="flex flex-col sm:flex-row gap-5 justify-center">
          <a href="#quote" className="px-10 py-4 bg-primary hover:bg-blue-700 text-white font-bold rounded-md transition-all uppercase tracking-wider text-sm shadow-xl shadow-primary/20">
            Book Your Detail
          </a>
          <a href="tel:3065550123" className="px-10 py-4 bg-transparent border-2 border-white hover:bg-white hover:text-black text-white font-bold rounded-md transition-all uppercase tracking-wider text-sm">
            Call Now: (306) 555-0123
          </a>
        </div>
        <div className="mt-16 text-sm text-body-text flex flex-wrap justify-center gap-8 font-medium">
          <span className="flex items-center gap-2"><span className="text-success text-lg">✓</span> Professional & Reliable</span>
          <span className="flex items-center gap-2"><span className="text-success text-lg">✓</span> Local Regina Business</span>
          <span className="flex items-center gap-2"><span className="text-success text-lg">✓</span> Pride in Workmanship</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
