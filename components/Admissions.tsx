
import React from 'react';
import { ADMISSIONS_INFO } from '../constants';

const Admissions: React.FC = () => {
  return (
    <section id="admissions" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-indigo-700 mb-12">
          Admissions
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          {/* Admissions Process */}
          <div className="bg-indigo-50 p-8 rounded-lg shadow-md hover:shadow-lg transition duration-300">
            <h3 className="text-2xl font-semibold text-indigo-800 mb-6 flex items-center">
              <svg className="w-7 h-7 mr-3 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              Process
            </h3>
            <ul className="space-y-4">
              {ADMISSIONS_INFO.process.map((step, index) => (
                <li key={index} className="flex items-start text-gray-700">
                  <span className="bg-indigo-600 text-white rounded-full h-8 w-8 flex items-center justify-center mr-3 flex-shrink-0">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ul>
          </div>

          {/* Requirements */}
          <div className="bg-green-50 p-8 rounded-lg shadow-md hover:shadow-lg transition duration-300">
            <h3 className="text-2xl font-semibold text-green-800 mb-6 flex items-center">
              <svg className="w-7 h-7 mr-3 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18s-3.332.477-4.5 1.253"></path></svg>
              Requirements
            </h3>
            <ul className="list-disc list-inside space-y-3 text-gray-700">
              {ADMISSIONS_INFO.requirements.map((req, index) => (
                <li key={index}>{req}</li>
              ))}
            </ul>
          </div>

          {/* Key Dates */}
          <div className="bg-yellow-50 p-8 rounded-lg shadow-md hover:shadow-lg transition duration-300">
            <h3 className="text-2xl font-semibold text-yellow-800 mb-6 flex items-center">
              <svg className="w-7 h-7 mr-3 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
              Key Dates
            </h3>
            <ul className="space-y-3">
              {ADMISSIONS_INFO.keyDates.map((date, index) => (
                <li key={index} className="text-gray-700 flex items-center">
                  <span className="text-yellow-600 mr-3 text-2xl">•</span> {date}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-16 text-center">
          <p className="text-xl text-gray-600 mb-6">
            Ready to embark on a journey of academic excellence?
          </p>
          <a
            href="#contact"
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105 inline-block"
          >
            Inquire Now
          </a>
        </div>
      </div>
    </section>
  );
};

export default Admissions;