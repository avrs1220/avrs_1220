import React from 'react';
import { Heart } from 'lucide-react';
import SocialLinks from './SocialLinks';

const Footer: React.FC = () => {
  const quickLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Experience', id: 'experience' },
    { name: 'Education', id: 'education' },
    { name: 'Contact', id: 'contact' }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gradient-to-r from-[#021533] to-[#021533]/95 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">AVRS_1220</h3>
            <p className="text-gray-300 leading-relaxed">
              MN Abdul Razzaq - Media Chief Commissioner, Director, and CEO dedicated to 
              excellence, innovation, and meaningful professional contributions.
            </p>
            <div className="pt-4">
              <SocialLinks />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-[#fab002]">Quick Links</h4>
            <nav className="space-y-2">
              {quickLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="block text-gray-300 hover:text-[#fab002] transition-colors duration-300"
                >
                  {link.name}
                </button>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-[#fab002]">Contact Info</h4>
            <div className="space-y-3 text-gray-300">
              <p>Phone: +94 76 870 9926</p>
              <p>Email: arazza2004@gmail.com</p>
              <p>Available for collaborations and opportunities</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 MN Abdul Razzaq (AVRS_1220). All rights reserved.
          </p>
          <div className="flex items-center space-x-1 text-gray-400 text-sm mt-4 md:mt-0">
            <span>Made with</span>
            <Heart size={16} className="text-[#fab002]" fill="currentColor" />
            <span>for professional excellence</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;