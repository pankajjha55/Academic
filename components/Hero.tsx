
import React from 'react';
import { SCHOOL_NAME, SCHOOL_SLOGAN } from '../constants';

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative bg-cover bg-center h-screen flex items-center justify-center text-white"
      style={{ backgroundImage: "url('https://picsum.photos/1600/900?random=5')" }}
    >
      <div className="absolute inset-0 bg-black opacity-60"></div>
      <div className="relative text-center p-8 max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-4 animate-fade-in-down">
          Welcome to {SCHOOL_NAME}
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl mb-8 animate-fade-in-up">
          {SCHOOL_SLOGAN}
        </p>
        <a
          href="#admissions"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105 inline-block"
        >
          Apply Now
        </a>
      </div>
    </section>
  );
};

export default Hero;