import React from 'react';
import { Award, Target, Users, Lightbulb } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    {
      icon: <Award size={24} />,
      title: 'Excellence',
      description: 'Committed to delivering exceptional results in every project and role.'
    },
    {
      icon: <Target size={24} />,
      title: 'Leadership',
      description: 'Leading teams and mentoring others while fostering collaborative environments.'
    },
    {
      icon: <Users size={24} />,
      title: 'Teamwork',
      description: 'Building strong relationships and achieving shared goals through cooperation.'
    },
    {
      icon: <Lightbulb size={24} />,
      title: 'Innovation',
      description: 'Embracing new technologies and creative solutions for continuous improvement.'
    }
  ];

  const languages = ['Tamil', 'Sinhala', 'English'];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-white to-[#fafafa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#021533] mb-4">
            About <span className="text-[#fab002]">Me</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Passionate professional with a strong commitment to ethical practices and continuous growth
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <div className="backdrop-blur-md bg-white/30 border border-gray-200/30 rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-[#021533] mb-4">Professional Profile</h3>
              <p className="text-gray-700 leading-relaxed">
                As a well-mannered and ethically grounded individual, I am deeply passionate about continuous 
                learning and excelling in a dynamic work environment. As a Media Chief Commissioner, I bring 
                a positive attitude, strong work ethic, and a commitment to excellence. I thrive in collaborative 
                settings, demonstrating exceptional problem-solving skills and the ability to foster effective 
                communication to achieve shared goals.
              </p>
            </div>

            <div className="backdrop-blur-md bg-white/30 border border-gray-200/30 rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-[#021533] mb-4">Languages</h3>
              <div className="flex flex-wrap gap-3">
                {languages.map((language) => (
                  <span
                    key={language}
                    className="px-4 py-2 bg-[#fab002]/10 text-[#021533] rounded-full border border-[#fab002]/20 font-medium"
                  >
                    {language}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="backdrop-blur-md bg-white/30 border border-gray-200/30 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <div className="flex items-center justify-center w-12 h-12 bg-[#fab002]/10 rounded-xl mb-4 text-[#fab002]">
                  {value.icon}
                </div>
                <h4 className="text-lg font-bold text-[#021533] mb-2">{value.title}</h4>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;