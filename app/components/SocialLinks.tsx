"use client";
import { useState } from 'react';

export default function SocialLinks() {
  const [hoveredLink, setHoveredLink] = useState(null);

  const socialLinks:any = [
    {
      id: 'github',
      name: 'GitHub',
      url: 'https://github.com',
      icon: '🐙',
      rating: 5,
      color: 'hover:text-gray-400',
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/dimas-priyandi-29b836174',
      icon: '💼',
      color: 'hover:text-blue-400',
    },
    {
      id: 'website',
      name: 'Website',
      url: 'https://kurocode.id',
      icon: '🌐',
      color: 'hover:text-purple-400',
    },
    {
      id: 'email',
      name: 'Email',
      url: 'mailto:masdidi00@gmail.com',
      icon: '✉️',
      color: 'hover:text-red-400',
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-4 justify-center md:justify-start">
      {socialLinks.map((link:any) => (
        <div key={link.id} className="relative group">
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setHoveredLink(link.id)}
            onMouseLeave={() => setHoveredLink(null)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-700 bg-canvasGray hover:bg-retroPurple/10 transition-all duration-300 ${link.color}`}
          >
            <span className="text-xl">{link.icon}</span>
            <span className="text-sm font-medium hidden sm:inline">{link.name}</span>
            {link.rating && hoveredLink === link.id && (
              <span className="ml-1 flex gap-0.5">
                {[...Array(link.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xs">★</span>
                ))}
              </span>
            )}
          </a>
        </div>
      ))}
    </div>
  );
}
