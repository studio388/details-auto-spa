import React from 'react';

const WhyChooseUs = () => {
  const highlights = [
    { 
      title: '5.0-Star Regina Excellence', 
      desc: 'Trusted by hundreds of local vehicle owners for uncompromising quality and detail.',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      )
    },
    { 
      title: 'Professional Craftsmanship', 
      desc: 'We don\'t just clean; we restore every inch with precision and care for that like-new feel.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    { 
      title: 'Local & Family-Owned', 
      desc: 'Proudly Regina-based. We treat every vehicle as if it were our own.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      )
    },
    { 
      title: 'Premium Care Products', 
      desc: 'Safe and effective solutions that are tough on Regina grime but gentle on your car.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a2 2 0 00-1.96 1.414l-.722 2.166a2 2 0 00.547 2.247l1.414 1.414a2 2 0 002.247.547l2.166-.722a2 2 0 001.414-1.96l-.477-2.387a2 2 0 00-.547-1.022z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7.5 4.5l-3 3m0 0l3 3m-3-3h16.5" />
        </svg>
      )
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <div className="relative">
              <div className="aspect-[4/5] bg-secondary-bg rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl">
                <img
                  src="/images/logo_concept.png"
                  alt="Details Auto Spa Logo Concept"
                  className="w-full h-full object-contain p-12 bg-zinc-900"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-primary text-white p-10 rounded-2xl hidden md:block shadow-2xl">
                <div className="text-5xl font-extrabold mb-1 font-heading italic">5.0</div>
                <div className="text-xs font-bold uppercase tracking-widest">Google Rating</div>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-10 tracking-tight uppercase font-heading leading-tight">
              Regina's <span className="text-primary">Choice</span> <br /> For Quality
            </h2>
            <div className="space-y-10">
              {highlights.map((item, index) => (
                <div key={index} className="flex gap-6 group">
                  <div className="flex-shrink-0 w-14 h-14 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 uppercase tracking-wide">{item.title}</h3>
                    <p className="text-body-text font-medium leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
