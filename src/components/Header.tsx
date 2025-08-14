import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header className={`fixed w-full top-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-800 to-cyan-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">R</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">Raghu Digital</h1>
              <p className="text-xs text-gray-600">Marketing Solutions</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-gray-800 hover:text-blue-800 transition-colors duration-200">Home</button>
            <button onClick={() => scrollToSection('about')} className="text-gray-800 hover:text-blue-800 transition-colors duration-200">About</button>
            <button onClick={() => scrollToSection('services')} className="text-gray-800 hover:text-blue-800 transition-colors duration-200">Services</button>
            <button onClick={() => scrollToSection('portfolio')} className="text-gray-800 hover:text-blue-800 transition-colors duration-200">Portfolio</button>
            <button onClick={() => scrollToSection('testimonials')} className="text-gray-800 hover:text-blue-800 transition-colors duration-200">Testimonials</button>
            <button onClick={() => scrollToSection('blog')} className="text-gray-800 hover:text-blue-800 transition-colors duration-200">Blog</button>
            <button onClick={() => scrollToSection('contact')} className="bg-gradient-to-r from-blue-800 to-cyan-500 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all duration-200 transform hover:scale-105">
              Get Consultation
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-800"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <nav className="flex flex-col py-4">
              <button onClick={() => scrollToSection('home')} className="py-3 px-4 text-gray-800 hover:bg-gray-100 text-left">Home</button>
              <button onClick={() => scrollToSection('about')} className="py-3 px-4 text-gray-800 hover:bg-gray-100 text-left">About</button>
              <button onClick={() => scrollToSection('services')} className="py-3 px-4 text-gray-800 hover:bg-gray-100 text-left">Services</button>
              <button onClick={() => scrollToSection('portfolio')} className="py-3 px-4 text-gray-800 hover:bg-gray-100 text-left">Portfolio</button>
              <button onClick={() => scrollToSection('testimonials')} className="py-3 px-4 text-gray-800 hover:bg-gray-100 text-left">Testimonials</button>
              <button onClick={() => scrollToSection('blog')} className="py-3 px-4 text-gray-800 hover:bg-gray-100 text-left">Blog</button>
              <button onClick={() => scrollToSection('contact')} className="mx-4 my-2 bg-gradient-to-r from-blue-800 to-cyan-500 text-white py-3 rounded-full text-center">
                Get Consultation
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;