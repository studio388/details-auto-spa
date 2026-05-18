import React from 'react';

const reviews = [
  {
    name: 'Sarah M.',
    location: 'Regina',
    text: 'My SUV was a disaster after a winter with three kids and a dog. Details Auto Spa made it look brand new again. I couldn\'t believe it! The attention to detail is unmatched.',
    rating: 5,
  },
  {
    name: 'James T.',
    location: 'Harbour Landing',
    text: 'The attention to detail is insane. They found dirt in places I didn\'t even know existed. Best car detailing in Regina, hands down. Professional and very thorough.',
    rating: 5,
  },
  {
    name: 'Robert K.',
    location: 'Regina SK',
    text: 'Professional, punctual, and did an incredible job on my truck. It hasn\'t looked this good since I drove it off the lot. Definitely my new go-to detailer.',
    rating: 5,
  },
];

const Reviews = () => {
  return (
    <section id="reviews" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight uppercase font-heading">
            Client <span className="text-primary">Testimonials</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {reviews.map((review, index) => (
            <div key={index} className="bg-secondary-bg p-10 rounded-2xl border border-zinc-800 shadow-2xl relative">
              <div className="absolute -top-5 left-10 w-10 h-10 bg-primary flex items-center justify-center rounded-lg shadow-xl shadow-primary/20">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 7.10457 14.017 6V5C14.017 3.89543 14.9124 3 16.017 3H19.017C21.2261 3 23.017 4.79086 23.017 7V15C23.017 18.3137 20.3307 21 17.017 21H14.017ZM1.01697 21L1.01697 18C1.01697 16.8954 1.9124 16 3.01697 16H6.01697C6.56925 16 7.01697 15.5523 7.01697 15V9C7.01697 8.44772 6.56925 8 6.01697 8H3.01697C1.9124 8 1.01697 7.10457 1.01697 6V5C1.01697 3.89543 1.9124 3 3.01697 3H6.01697C8.22611 3 10.017 4.79086 10.017 7V15C10.017 18.3137 7.33068 21 4.01697 21H1.01697Z" />
                </svg>
              </div>
              <div className="flex text-primary mb-6 mt-2">
                {[...Array(review.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-body-text italic mb-10 leading-relaxed font-medium">"{review.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center text-primary font-bold border border-zinc-700 uppercase">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-white uppercase tracking-wider">{review.name}</div>
                  <div className="text-xs text-primary font-bold uppercase tracking-widest">{review.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
