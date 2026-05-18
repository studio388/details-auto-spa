import React from 'react';

const services = [
  {
    title: 'Interior Detailing',
    description: 'Deep steam cleaning, vacuuming, and surface restoration. We remove every crumb, stain, and odor.',
    image: '/images/interior.png',
  },
  {
    title: 'Exterior Detailing',
    description: 'Hand wash, clay bar treatment, and wax protection. Restore your vehicle\'s shine and protect the paint.',
    image: '/images/exterior.png',
  },
  {
    title: 'Full Vehicle Packages',
    description: 'The ultimate transformation. Combining our premium interior and exterior services for a showroom finish.',
    image: '/images/hero.png',
  },
  {
    title: 'Truck Detailing',
    description: 'Heavy-duty cleaning for Regina\'s hardest-working trucks. We handle the mud, salt, and grime.',
    image: '/images/truck.png',
  },
  {
    title: 'Pet Hair Removal',
    description: 'Say goodbye to stubborn pet hair. Specialized tools leave your seats hair-free and clean.',
    image: '/images/pet_hair.png',
  },
  {
    title: 'Deep Restoration',
    description: 'Bringing neglected vehicles back to life. Ideal for lease returns, pre-sale prep, or neglected cars.',
    image: '/images/interior.png', // Reusing interior or could use engine
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-secondary-bg">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight uppercase font-heading">
            Our <span className="text-primary">Premium</span> Services
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-body-text max-w-2xl mx-auto font-medium">
            From quick refreshes to deep restorations, we offer a range of premium services tailored to Regina's climate and your vehicle's needs.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group bg-[#252525] rounded-xl overflow-hidden shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-zinc-800"
            >
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute bottom-4 left-6">
                   <h3 className="text-xl font-bold text-white uppercase tracking-wider">{service.title}</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-body-text mb-6 line-clamp-3 leading-relaxed">
                  {service.description}
                </p>
                <a 
                  href="#quote" 
                  className="inline-flex items-center text-primary font-bold uppercase tracking-widest text-xs group-hover:gap-3 transition-all"
                >
                  Book Service <span className="ml-2">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
