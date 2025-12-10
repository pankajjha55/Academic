import React, { useState, useEffect } from 'react';
import { TESTIMONIALS } from '../constants';
import { Testimonial } from '../types';

const Testimonials: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  useEffect(() => {
    // Simulate async data fetching with a slightly different delay
    const timer = setTimeout(() => {
      setTestimonials(TESTIMONIALS);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="testimonials" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-indigo-700 mb-12">
          What Our Students Say
        </h2>
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="bg-gray-100 p-6 rounded-lg shadow-md animate-pulse"
              >
                <div className="flex justify-center mb-4">
                  <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
                </div>
                <div className="h-4 bg-gray-300 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-300 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-300 rounded w-2/3 mb-4 mx-auto"></div>
                <div className="flex justify-end">
                  <div className="h-4 bg-gray-300 rounded w-1/3"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-gray-100 p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300 transform hover:scale-105"
              >
                <div className="flex justify-center mb-4">
                  <svg
                    className="w-12 h-12 text-indigo-500"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M9.25 10C8.56 10 8 10.56 8 11.25V14.5C8 15.19 8.56 15.75 9.25 15.75H10.5C11.19 15.75 11.75 15.19 11.75 14.5V11.25C11.75 10.56 11.19 10 10.5 10H9.25ZM16.25 10C15.56 10 15 10.56 15 11.25V14.5C15 15.19 15.56 15.75 16.25 15.75H17.5C18.19 15.75 18.75 15.19 18.75 14.5V11.25C18.75 10.56 18.19 10 17.5 10H16.25ZM12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" />
                  </svg>
                </div>
                <p className="italic text-gray-700 mb-4 text-lg">"{testimonial.quote}"</p>
                <p className="font-semibold text-indigo-600 text-right">
                  - {testimonial.name}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Testimonials;