import React from 'react';
import { MapPin, Calendar, ChevronRight } from 'lucide-react';

const Experience: React.FC = () => {
  const experiences = [
    {
      title: 'Media Chief Commissioner',
      company: 'STYLISH RAPTURE',
      location: 'Present',
      description: 'Leading media management, content creation, public relations, event coverage, team leadership, marketing & promotion, and technical support.',
      skills: ['Media Management', 'Content Creation', 'Public Relations', 'Event Coverage', 'Team Leadership', 'Marketing & Promotion', 'Technical Support']
    },
    {
      title: 'Founder / Director / CEO',
      company: 'ACHIEVERS HORIZON CAMPUS',
      location: 'Present',
      description: 'As Director, responsible for strategic planning, organizational leadership, academic program development, and institutional growth.',
      skills: ['Strategic Planning', 'Leadership', 'Program Development', 'Business Management']
    },
    {
      title: 'Founder / Director',
      company: 'ASTRO SHUTTER PHOTOGRAPHY',
      location: 'Present',
      description: 'Managing client relationships, driving innovation & creative direction, business development, marketing & branding, and organizing events & workshops.',
      skills: ['Client Management', 'Creative Direction', 'Business Development', 'Marketing & Branding', 'Event Organization']
    },
    {
      title: 'FIRST AID Sergeant',
      company: 'KEGALLE DISTRICT',
      location: 'Past',
      description: 'Led and mentored scout members, organizing training and events. Promoted teamwork, discipline, and leadership skills within the group.',
      skills: ['Leadership', 'Training', 'Team Building', 'Event Organization']
    },
    {
      title: 'Scout Captain',
      company: 'KG/MW/DELGAHAGODA MKV',
      location: 'Past',
      description: 'Led school scouting activities, mentoring younger scouts and ensuring smooth event execution. Fostered leadership and responsibility in students.',
      skills: ['Mentoring', 'Leadership Development', 'Event Management']
    },
    {
      title: 'Staff Member',
      company: 'NTA MEDICAL ACADEMY',
      location: 'Past',
      description: 'Assisted with administrative tasks and supported both staff and students. Organized training sessions and managed student records.',
      skills: ['Administration', 'Student Support', 'Training Organization', 'Record Management']
    }
  ];

  const skills = [
    'Project Management',
    'Public Relations',
    'Teamwork',
    'Time Management',
    'Leadership',
    'Effective Communication',
    'Critical Thinking',
    'Adobe Illustrator',
    'Adobe Photoshop',
    'First Aid & Emergency Care',
    'Microsoft Office',
    'Social Media Analytics'
  ];

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-[#fafafa] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#021533] mb-4">
            Professional <span className="text-[#fab002]">Experience</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            A comprehensive overview of my professional journey and achievements
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <div className="lg:col-span-2">
            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className="backdrop-blur-md bg-white/40 border border-gray-200/30 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-grow">
                      <h3 className="text-xl font-bold text-[#021533] mb-2">{exp.title}</h3>
                      <div className="flex items-center text-[#fab002] font-medium mb-1">
                        <span>{exp.company}</span>
                      </div>
                      <div className="flex items-center text-gray-500 text-sm">
                        <Calendar size={16} className="mr-1" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                    <ChevronRight className="text-[#fab002] mt-2" size={20} />
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-[#fab002]/10 text-[#021533] rounded-full text-sm border border-[#fab002]/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="backdrop-blur-md bg-white/40 border border-gray-200/30 rounded-2xl p-8 shadow-lg sticky top-24">
              <h3 className="text-2xl font-bold text-[#021533] mb-6">Core Skills</h3>
              <div className="space-y-3">
                {skills.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center justify-between p-3 bg-white/50 rounded-lg border border-gray-200/20"
                  >
                    <span className="text-[#021533] font-medium">{skill}</span>
                    <div className="w-2 h-2 bg-[#fab002] rounded-full"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;