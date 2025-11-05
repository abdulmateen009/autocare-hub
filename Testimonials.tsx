import React from 'react';
import type { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    quote: "Absolutely fantastic service from start to finish. The team at AutoCare Hub is professional, efficient, and transparent. My car feels brand new!",
    author: "Alex Rodriguez",
    image: 'https://picsum.photos/id/237/100/100'
  },
  {
    quote: "I was impressed with the quality of parts and the affordable prices. The staff was incredibly friendly and helpful. I highly recommend them to everyone.",
    author: "Maria Keller",
    image: 'https://picsum.photos/id/1027/100/100'
  },
  {
    quote: "The diagnostic service was spot on. They found the issue quickly and fixed it the same day. Trustworthy and reliable, I won't go anywhere else.",
    author: "James Chen",
    image: 'https://picsum.photos/id/1005/100/100'
  },
];

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
    <div className="bg-white p-8 rounded-lg shadow-lg flex flex-col items-center text-center">
        <img src={testimonial.image} alt={testimonial.author} className="w-24 h-24 rounded-full mb-6 border-4 border-amber-400 object-cover" />
        <p className="text-gray-600 italic mb-6 text-lg">"{testimonial.quote}"</p>
        <h4 className="font-bold text-gray-900 text-xl">- {testimonial.author}</h4>
    </div>
);

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-gray-900">What Our Customers Say</h2>
          {/* Fix: Properly close the paragraph tag below. */}
          <p className="mt-4 text-lg text-gray-600">
            We pride ourselves on providing the best service possible.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;