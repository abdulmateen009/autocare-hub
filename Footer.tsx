
import React from 'react';
import { CarIcon, FacebookIcon, TwitterIcon, InstagramIcon } from './icons/Icons';

const Footer: React.FC = () => {
  const socialLinks = [
    { href: '#', Icon: FacebookIcon },
    { href: '#', Icon: TwitterIcon },
    { href: '#', Icon: InstagramIcon },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <div className="mb-6 md:mb-0">
            <a href="#home" className="flex items-center justify-center md:justify-start space-x-2 text-white hover:text-amber-400 transition-colors">
                <CarIcon className="h-8 w-8 text-amber-400" />
                <span className="text-2xl font-bold">AutoCare Hub</span>
            </a>
            <p className="mt-2 max-w-sm">Your trusted partner in automobile care and maintenance.</p>
          </div>
          <div className="flex justify-center space-x-6">
            {socialLinks.map(({ href, Icon }, index) => (
              <a key={index} href={href} className="text-gray-400 hover:text-amber-400 transition-colors duration-300">
                <Icon className="h-8 w-8" />
                <span className="sr-only">Social media link</span>
              </a>
            ))}
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} AutoCare Hub. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
