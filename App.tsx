
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Programs from './components/Programs';
import Testimonials from './components/Testimonials'; // Import new component
import Admissions from './components/Admissions';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CallToAction from './components/CallToAction';
import Chatbot from './components/Chatbot';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-[60px] md:pt-[70px]"> {/* Offset for fixed navbar */}
        <Hero />
        <About />
        <Programs />
        <Testimonials /> {/* Render new component */}
        <Admissions />
        <Contact />
      </main>
      <Footer />
      <CallToAction />
      <Chatbot />
    </div>
  );
};

export default App;
