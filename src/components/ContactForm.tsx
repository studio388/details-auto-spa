import React from 'react';

const ContactForm = () => {
  return (
    <section id="quote" className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="bg-secondary-bg rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col lg:flex-row border border-zinc-800">
          <div className="p-10 md:p-16 lg:w-2/5 bg-primary text-white flex flex-col justify-center">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-8 uppercase font-heading italic leading-tight">Get Your <br />Free Quote</h2>
            <p className="mb-12 text-blue-100 font-medium leading-relaxed">
              Tell us about your vehicle and the services you're interested in. We'll get back to you with a custom estimate within 24 hours.
            </p>
            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-primary transition-all duration-300">
                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                   </svg>
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-blue-200">Call Us</div>
                  <div className="text-lg font-bold">(306) 555-0123</div>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-primary transition-all duration-300">
                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                   </svg>
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-blue-200">Location</div>
                  <div className="text-lg font-bold">Regina, SK</div>
                </div>
              </div>
            </div>
          </div>
          <div className="p-10 md:p-16 lg:w-3/5 bg-[#1A1A1A]">
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-xs font-bold mb-3 uppercase tracking-widest text-zinc-500">Name</label>
                  <input type="text" placeholder="John Doe" className="w-full px-5 py-4 rounded-xl border border-zinc-800 bg-zinc-900 text-white focus:ring-2 focus:ring-primary outline-none transition-all font-medium" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-3 uppercase tracking-widest text-zinc-500">Phone Number</label>
                  <input type="tel" placeholder="(306) 555-0123" className="w-full px-5 py-4 rounded-xl border border-zinc-800 bg-zinc-900 text-white focus:ring-2 focus:ring-primary outline-none transition-all font-medium" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-xs font-bold mb-3 uppercase tracking-widest text-zinc-500">Vehicle Type</label>
                  <input type="text" placeholder="e.g., Ford F-150, Honda CR-V" className="w-full px-5 py-4 rounded-xl border border-zinc-800 bg-zinc-900 text-white focus:ring-2 focus:ring-primary outline-none transition-all font-medium" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-3 uppercase tracking-widest text-zinc-500">Requested Service</label>
                  <div className="relative">
                    <select className="w-full px-5 py-4 rounded-xl border border-zinc-800 bg-zinc-900 text-white focus:ring-2 focus:ring-primary outline-none transition-all appearance-none font-medium">
                      <option>Interior Detailing</option>
                      <option>Exterior Detailing</option>
                      <option>Full Vehicle Package</option>
                      <option>Truck Detailing</option>
                      <option>Pet Hair Removal</option>
                      <option>Deep Restoration</option>
                    </select>
                    <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-500">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold mb-3 uppercase tracking-widest text-zinc-500">Message (Optional)</label>
                <textarea rows={4} placeholder="Tell us more about your vehicle's condition..." className="w-full px-5 py-4 rounded-xl border border-zinc-800 bg-zinc-900 text-white focus:ring-2 focus:ring-primary outline-none transition-all resize-none font-medium"></textarea>
              </div>
              <button type="submit" className="w-full py-5 bg-primary hover:bg-blue-700 text-white font-extrabold rounded-xl transition-all shadow-xl shadow-primary/20 uppercase tracking-widest italic">
                Get My Free Quote
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
