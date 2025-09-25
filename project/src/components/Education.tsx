import React from 'react';
import { GraduationCap, Award, BookOpen, Calendar } from 'lucide-react';

const Education: React.FC = () => {
  const education = [
    {
      year: '2024',
      institution: 'PIONEER INTERNATIONAL CAMPUS',
      qualification: 'Software Engineering (HND)',
      description: 'Comprehensive program covering software development, programming languages, system design, and project management methodologies.',
      category: 'degree',
      icon: <GraduationCap size={20} />
    },
    {
      year: '2020 (2021)',
      institution: 'KG/MW/DELGAHAGODA MKV',
      qualification: 'GCE Ordinary Level',
      description: 'Successfully completed secondary education with comprehensive subjects covering sciences, mathematics, and languages.',
      category: 'school',
      icon: <BookOpen size={20} />
    }
  ];

  const certifications = [
    {
      institution: 'Buldosoft Academy',
      course: 'Computer Science',
      description: 'Foundation course in computer science fundamentals, algorithms, and programming concepts.'
    },
    {
      institution: 'MASS TECH International',
      course: 'Ethical Hacking',
      description: 'Advanced cybersecurity training focusing on ethical hacking techniques and network security.'
    },
    {
      institution: 'MASS TECH International',
      course: 'Robotics',
      description: 'Comprehensive robotics course covering automation, sensors, and robotic system design.'
    },
    {
      institution: 'MASS TECH International',
      course: 'Artificial Intelligence',
      description: 'AI fundamentals including machine learning, neural networks, and intelligent system development.'
    },
    {
      institution: 'GENIUS LEADERSHIP ACADEMY',
      course: 'Leadership Course Level 2',
      description: 'Advanced leadership training focusing on team management, strategic thinking, and organizational leadership.'
    },
    {
      institution: 'INSTITUTE OF INNOVATORS',
      course: 'Coding Course',
      description: 'Intensive programming course covering multiple languages and development frameworks.'
    },
    {
      institution: 'St. John Ambulance Association & Brigade',
      course: 'First Aid Course, CPR Programme, Patient Transport',
      description: 'Comprehensive medical emergency training including first aid, CPR techniques, and patient care.'
    },
    {
      institution: 'Scouts Association Sri Lanka',
      course: 'Teacher Training',
      description: 'Training program for scout leadership and youth mentoring methodologies.'
    },
    {
      institution: 'CITY COLLEGE',
      course: 'MS Office Package',
      description: 'Professional certification in Microsoft Office suite including Word, Excel, PowerPoint, and Access.'
    },
    {
      institution: 'CeyLearn Academy',
      course: 'Graphic Design',
      description: 'Creative design course covering visual communication, branding, and digital design principles.'
    },
    {
      institution: 'GOLDEN COLLEGE',
      course: 'Social Media Analyzing',
      description: 'Advanced social media analytics, content strategy, and digital marketing metrics.'
    },
    {
      institution: 'Alison Campus',
      course: 'Photography & Videography',
      description: 'Professional photography and videography techniques including post-production and editing.'
    }
  ];

  const activities = [
    'Student Parliament President - KG/MW/DELGAHAGODA MKV',
    'Senior Prefect - KG/MW/DELGAHAGODA MKV',
    'Scout Association Captain - KG/MW/DELGAHAGODA MKV',
    'Coordinator, Student Council - PIONEER INTERNATIONAL CAMPUS',
    'Kegalle District Surgeon - St. John Ambulance Association',
    'Media Chief Commissioner - NTA MEDICAL ACADEMY',
    'Founder / Director - ASTRO SHUTTER PHOTOGRAPHY',
    'Founder / Director - ACHIEVERS HORIZON CAMPUS',
    'Media Unit - UNDERGRADUATES SOCIETY'
  ];

  return (
    <section id="education" className="py-20 bg-gradient-to-br from-white to-[#fafafa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#021533] mb-4">
            Education & <span className="text-[#fab002]">Certifications</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Continuous learning and professional development through diverse educational experiences
          </p>
        </div>

        {/* Main Education */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-[#021533] mb-8 flex items-center">
            <GraduationCap className="mr-3 text-[#fab002]" size={28} />
            Formal Education
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {education.map((edu, index) => (
              <div
                key={index}
                className="backdrop-blur-md bg-white/40 border border-gray-200/30 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center mb-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-[#fab002]/10 rounded-xl mr-4 text-[#fab002]">
                    {edu.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-[#021533]">{edu.qualification}</h4>
                    <p className="text-[#fab002] font-medium">{edu.institution}</p>
                    <div className="flex items-center text-gray-500 text-sm mt-1">
                      <Calendar size={16} className="mr-1" />
                      <span>{edu.year}</span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed">{edu.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-[#021533] mb-8 flex items-center">
            <Award className="mr-3 text-[#fab002]" size={28} />
            Professional Certifications
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="backdrop-blur-md bg-white/30 border border-gray-200/30 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <div className="flex items-center justify-center w-10 h-10 bg-[#fab002]/10 rounded-lg mb-4 text-[#fab002]">
                  <Award size={20} />
                </div>
                <h4 className="text-lg font-bold text-[#021533] mb-2">{cert.course}</h4>
                <p className="text-[#fab002] font-medium text-sm mb-3">{cert.institution}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Extra Curricular Activities */}
        <div>
          <h3 className="text-2xl font-bold text-[#021533] mb-8 flex items-center">
            <BookOpen className="mr-3 text-[#fab002]" size={28} />
            Extra Curricular Activities
          </h3>
          <div className="backdrop-blur-md bg-white/40 border border-gray-200/30 rounded-2xl p-8 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activities.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center p-4 bg-white/50 rounded-lg border border-gray-200/20 hover:bg-white/70 transition-all duration-300"
                >
                  <div className="w-2 h-2 bg-[#fab002] rounded-full mr-4 flex-shrink-0"></div>
                  <span className="text-[#021533] font-medium">{activity}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;