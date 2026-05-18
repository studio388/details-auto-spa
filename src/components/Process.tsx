import React from 'react';

const Process = () => {
  const steps = [
    { 
      title: 'Request Quote', 
      desc: 'Fill out our simple online form or call us for a fast, free estimate for your vehicle.' 
    },
    { 
      title: 'Schedule Appointment', 
      desc: 'Pick a time that works for you. We provide reliable service and clear communication.' 
    },
    { 
      title: 'Showroom Finish', 
      desc: 'Experience the transformation and drive away in a vehicle that feels brand new again.' 
    },
  ];

  return (
    <section className="py-24 bg-secondary-bg">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight uppercase font-heading">
            Simple <span className="text-primary">3-Step</span> Process
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
        </div>
        <div className="flex flex-col md:flex-row gap-12 justify-center">
          {steps.map((step, index) => (
            <div key={index} className="flex-1 text-center relative group">
              <div className="w-20 h-20 bg-zinc-900 border-2 border-primary text-primary text-3xl font-extrabold rounded-full flex items-center justify-center mx-auto mb-8 z-10 relative group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-xl shadow-primary/10">
                {index + 1}
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-1/2 w-full h-0.5 bg-zinc-800 -z-0"></div>
              )}
              <h3 className="text-2xl font-bold mb-4 uppercase tracking-wide">{step.title}</h3>
              <p className="text-body-text font-medium leading-relaxed max-w-sm mx-auto">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
