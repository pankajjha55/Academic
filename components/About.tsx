
import React from 'react';
import { SCHOOL_DESCRIPTION, SCHOOL_NAME } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-indigo-700 mb-12">
          About {SCHOOL_NAME}
        </h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-lg text-gray-700 leading-relaxed">
            <p className="mb-6">
              {SCHOOL_DESCRIPTION}
            </p>
            <p>
              We believe in fostering a learning environment where every student feels valued, supported, and challenged. Our commitment to academic rigor is balanced with a strong emphasis on personal development, extracurricular involvement, and community service.
            </p>
          </div>
          <div className="rounded-lg shadow-xl overflow-hidden">
            <img
              src="https://picsum.photos/800/600?random=6"
              alt="Students in a classroom"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
        <div className="mt-16 text-center">
            <h3 className="text-3xl font-semibold text-indigo-600 mb-6">Our Mission</h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                To inspire a passion for learning, cultivate critical thinkers, and empower compassionate leaders who will shape a better world.
            </p>
        </div>
      </div>
    </section>
  );
};

export default About;