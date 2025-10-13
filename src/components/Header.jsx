import { useState } from 'react';
import { Phone, Menu, X, Calculator, Mail } from 'lucide-react';
import { SITE } from '../config/siteConfig';

export default function Header({ onCalculatorClick, onContactClick, onHomeClick }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleNavClick = (action) => {
    setIsMenuOpen(false);
    if (action) action();
  };

  return (
    <header className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer"
            onClick={() => handleNavClick(onHomeClick)}
          >
            <h1 className="text-2xl font-bold text-blue-600">{SITE.name}</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => handleNavClick(onHomeClick)}
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Home
            </button>
            <button 
              onClick={() => handleNavClick(onCalculatorClick)}
              className="flex items-center text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              <Calculator className="h-4 w-4 mr-1" />
              Calculator
            </button>
            <button 
              onClick={() => handleNavClick(onContactClick)}
              className="flex items-center text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              <Mail className="h-4 w-4 mr-1" />
              Contact
            </button>
            <a 
              href={`tel:${SITE.phone}`}
              className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Phone className="h-4 w-4 mr-2" />
              {SITE.phone}
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-gray-700 hover:text-blue-600"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <button
                onClick={() => handleNavClick(onHomeClick)}
                className="text-gray-700 hover:text-blue-600 font-medium text-left transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => handleNavClick(onCalculatorClick)}
                className="flex items-center text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                <Calculator className="h-4 w-4 mr-2" />
                Calculator
              </button>
              <button
                onClick={() => handleNavClick(onContactClick)}
                className="flex items-center text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                <Mail className="h-4 w-4 mr-2" />
                Contact
              </button>
              <a
                href={`tel:${SITE.phone}`}
                className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors w-full"
              >
                <Phone className="h-4 w-4 mr-2" />
                {SITE.phone}
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}