
import React, { useState, useEffect } from 'react';
import type { NavLink } from '../types';
import { CarIcon, MenuIcon, CloseIcon } from './icons/Icons';

const navLinks: NavLink[] = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#shop', label: 'Shop' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#contact', label: 'Contact' },
];

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-gray-900/95 shadow-lg backdrop-blur-sm' : 'bg-gray-900'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#home" className="flex items-center space-x-2 text-white hover:text-amber-400 transition-colors">
            <CarIcon className="h-8 w-8 text-amber-400" />
            <span className="text-2xl font-bold">AutoCare Hub</span>
          </a>

          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-lg font-medium text-gray-300 hover:text-amber-400 transition-colors duration-300">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-300 hover:text-amber-400 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <CloseIcon className="h-8 w-8" /> : <MenuIcon className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-20 left-0 w-full bg-gray-900 transition-transform duration-300 ease-in-out ${isMenuOpen ? 'transform translate-y-0' : 'transform -translate-y-full opacity-0'}`}>
        {isMenuOpen && (
            <nav className="flex flex-col items-center space-y-4 py-8">
                {navLinks.map((link) => (
                <a 
                    key={link.href} 
                    href={link.href} 
                    className="text-2xl font-medium text-gray-300 hover:text-amber-400 transition-colors duration-300"
                    onClick={() => setIsMenuOpen(false)}
                >
                    {link.label}
                </a>
                ))}
            </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
