
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-[60vh] md:h-[80vh] flex items-center justify-center text-white">
      <div className="absolute inset-0 bg-black opacity-60"></div>
      <img src="https://picsum.photos/1920/1080?grayscale&blur=2" alt="Mechanic working on a car" className="absolute inset-0 w-full h-full object-cover"/>
      <div className="relative z-10 text-center px-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-4 drop-shadow-lg">
          Expert Automobile Care You Can Trust
        </h1>
        <p className="text-lg md:text-2xl mb-8 max-w-3xl mx-auto drop-shadow-md">
          Reliable services, quality parts, and trusted professionals dedicated to keeping you on the road.
        </p>
        <a 
          href="#contact" 
          className="inline-block bg-amber-500 text-gray-900 font-bold py-3 px-8 rounded-full text-lg hover:bg-amber-400 transition-transform duration-300 ease-in-out hover:scale-105 shadow-lg"
        >
          Book a Service Now
        </a>
      </div>
    </section>
  );
};

export default Hero;
