import React from 'react';

const Gallery = () => {
  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight uppercase font-heading">
            The <span className="text-primary">After</span> Result
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-body-text max-w-2xl mx-auto font-medium">
            Meticulous attention to detail on every square inch. We don't stop until it's perfect.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Featured Transformation */}
          <div className="relative group overflow-hidden rounded-2xl border border-zinc-800 shadow-2xl md:col-span-2">
             <div className="aspect-[21/9] w-full">
                <img 
                  src="/images/before_after/engine.png" 
                  alt="Engine Bay Transformation" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
             </div>
             <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8">
                <div className="inline-block px-3 py-1 mb-4 text-[10px] font-bold tracking-widest uppercase bg-primary text-white rounded-sm w-fit">
                  Featured Result
                </div>
                <h3 className="text-2xl md:text-3xl font-extrabold text-white uppercase font-heading italic">Engine Bay Restoration</h3>
                <p className="text-zinc-300 max-w-lg mt-2 font-medium">From grease-covered and dusty to a showroom-ready finish. We treat the parts you don't even see.</p>
             </div>
          </div>
          
          {/* Smaller grid items */}
          <div className="relative group overflow-hidden rounded-2xl border border-zinc-800 shadow-2xl">
             <div className="aspect-video w-full">
                <img 
                  src="/images/interior.png" 
                  alt="Interior Detail" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
             </div>
             <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="px-6 py-2 bg-white text-black font-bold uppercase tracking-widest text-xs rounded-sm">View Result</span>
             </div>
          </div>
          
          <div className="relative group overflow-hidden rounded-2xl border border-zinc-800 shadow-2xl">
             <div className="aspect-video w-full">
                <img 
                  src="/images/truck.png" 
                  alt="Truck Detail" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
             </div>
             <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="px-6 py-2 bg-white text-black font-bold uppercase tracking-widest text-xs rounded-sm">View Result</span>
             </div>
          </div>
        </div>
        
        <div className="mt-16 text-center">
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center px-10 py-4 bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold rounded-md transition-all uppercase tracking-widest text-sm"
          >
            See More on Instagram
          </a>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
