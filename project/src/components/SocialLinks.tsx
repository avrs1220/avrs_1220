import React from 'react';
import { ExternalLink, Globe, Instagram, Music, Facebook, Youtube } from 'lucide-react';

const SocialLinks: React.FC = () => {
  const socialLinks = [
    {
      name: 'Blog',
      url: 'https://avrs1220.blogspot.com/',
      icon: <Globe size={20} />,
      color: '#FF5722'
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/avrs_1220/',
      icon: <Instagram size={20} />,
      color: '#E4405F'
    },
    {
      name: 'TikTok',
      url: 'https://www.tiktok.com/@mr_arn_biker/',
      icon: <Music size={20} />,
      color: '#000000'
    },
    {
      name: 'Facebook',
      url: 'https://web.facebook.com/profile.php?id=100084084283305',
      icon: <Facebook size={20} />,
      color: '#1877F2'
    },
    {
      name: 'YouTube',
      url: 'https://www.youtube.com/@avrs_1220',
      icon: <Youtube size={20} />,
      color: '#FF0000'
    }
  ];

  return (
    <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
      {socialLinks.map((link) => (
        <a
          key={link.name}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center justify-center w-12 h-12 rounded-full backdrop-blur-md bg-white/20 border border-gray-200/30 hover:bg-white/30 transition-all duration-300 transform hover:scale-110 shadow-lg"
          style={{ '--hover-color': link.color } as React.CSSProperties}
        >
          <div className="text-[#021533] group-hover:text-[#fab002] transition-colors duration-300">
            {link.icon}
          </div>
          <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-xs bg-[#021533] text-white px-2 py-1 rounded-md whitespace-nowrap">
              {link.name}
            </span>
          </div>
        </a>
      ))}
    </div>
  );
};

export default SocialLinks;