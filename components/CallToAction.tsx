
import React from 'react';

const CallToAction: React.FC = () => {
  return (
    <a
      href="#admissions"
      className="fixed bottom-4 right-4 bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-full shadow-lg transition duration-300 transform hover:scale-110 z-50 md:bottom-8 md:right-8 lg:bottom-12 lg:right-12"
    >
      Apply Now!
    </a>
  );
};

export default CallToAction;