import React from 'react';

const StickyCTA = () => {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 md:hidden w-[90%] bg-zinc-900/90 backdrop-blur-md border border-zinc-800 p-2 rounded-2xl flex gap-2 shadow-2xl">
      <a
        href="tel:3065550123"
        className="flex-1 flex items-center justify-center gap-2 py-4 bg-primary text-white font-extrabold rounded-xl active:scale-95 transition-all uppercase tracking-widest text-xs shadow-lg shadow-primary/20"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
        Call Now
      </a>
      <a
        href="#quote"
        className="flex-1 flex items-center justify-center gap-2 py-4 bg-white text-black font-extrabold rounded-xl active:scale-95 transition-all uppercase tracking-widest text-xs shadow-lg"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
        Get Quote
      </a>
    </div>
  );
};

export default StickyCTA;
