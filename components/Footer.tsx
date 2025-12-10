
import React from 'react';
import { NAV_LINKS, SCHOOL_NAME } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white py-10">
      <div className="container mx-auto px-4 text-center md:flex md:justify-between md:items-center">
        <div className="mb-6 md:mb-0">
          <p className="text-xl font-bold mb-2">{SCHOOL_NAME}</p>
          <p className="text-gray-400">© {new Date().getFullYear()} All rights reserved.</p>
        </div>
        <div className="mb-6 md:mb-0">
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="text-gray-400 hover:text-white transition duration-300">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
          <div className="flex justify-center space-x-4">
            <a href="#" className="text-gray-400 hover:text-white transition duration-300">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.776-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33V22C17.34 21.244 22 16.991 22 12z" clipRule="evenodd" /></svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition duration-300">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.488 2.016A11.977 11.977 0 0112 2c-2.835 0-5.467.846-7.5 2.3A12.017 12.017 0 0012 22c2.415 0 4.67-.665 6.5-1.748-.044-.265-.087-.53-.128-.795-1.045-.69-1.928-1.464-2.67-2.348A3.658 3.658 0 0012 16.128c-2.486 0-4.502-2.016-4.502-4.502 0-2.486 2.016-4.502 4.502-4.502 1.348 0 2.56.592 3.393 1.536.834.943 1.295 2.238 1.295 3.55 0 1.206-.41 2.35-.917 3.256-.508.905-1.22 1.66-2.072 2.26a8.775 8.775 0 01-.735.48c.045.282.09.566.136.85.04.254.085.508.13.763.14.717.306 1.428.497 2.128a11.954 11.954 0 01-2.91 1.203A11.95 11.95 0 0012 22c-5.405 0-9.843-4.364-9.98-9.76a11.986 11.986 0 012.332-6.52A11.942 11.942 0 0112 2c-.066 0-.131.006-.196.016z" clipRule="evenodd" /></svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition duration-300">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.921c-.724.32-1.502.53-2.304.621a4.86 4.86 0 002.115-2.207 8.342 8.342 0 01-2.605.996 4.856 4.856 0 00-8.312 4.425 13.879 13.879 0 01-10.0-5.023 4.872 4.872 0 001.525 6.467A4.866 4.866 0 013 9.492v.052a4.86 4.86 0 003.875 4.744A4.861 4.861 0 013 14.529a4.864 4.864 0 004.555 3.379A9.767 9.767 0 012 20.25c-.381 0-.76-.021-1.13-.062a13.849 13.849 0 007.548 2.213c9.142 0 14.167-7.545 14.167-14.167 0-.213-.005-.426-.015-.637A10.155 10.155 0 0022 4.26z" /></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
