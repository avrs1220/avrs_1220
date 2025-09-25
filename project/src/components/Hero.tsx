import React from 'react';
import SocialLinks from './SocialLinks';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <div className="animate-fade-in-up">
              <h1 className="text-4xl md:text-6xl font-bold text-[#021533] mb-4">
                MN ABDUL
                <span className="text-[#fab002]"> RAZZAQ</span>
              </h1>
              <div className="text-xl md:text-2xl text-gray-600 mb-2">
                <span className="text-[#fab002] font-semibold">AVRS_1220</span>
              </div>
              <p className="text-lg md:text-xl text-[#021533] mb-6">
                Media Chief Commissioner | Director | CEO
              </p>
              <p className="text-gray-600 text-base md:text-lg mb-8 leading-relaxed max-w-2xl">
                A well-mannered and ethically grounded individual, deeply passionate about continuous learning 
                and excelling in a dynamic work environment. With integrity and high moral values as guiding 
                principles, dedicated to professional growth and making meaningful contributions to organizational success.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-8 py-3 bg-[#fab002] text-white rounded-full font-medium hover:bg-[#e09e02] transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Get In Touch
                </button>
                <button
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-8 py-3 border-2 border-[#021533] text-[#021533] rounded-full font-medium hover:bg-[#021533] hover:text-white transition-all duration-300"
                >
                  Learn More
                </button>
              </div>

              <SocialLinks />
            </div>
          </div>

          {/* Photo */}
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#fab002] to-[#021533] rounded-full blur-2xl opacity-20 animate-pulse"></div>
              <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-white shadow-2xl backdrop-blur-sm bg-white/10">
                <img
                  src="/1001098549.png"
                  alt="MN Abdul Razzaq"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;