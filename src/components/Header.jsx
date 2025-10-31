import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import SITE from '../config/siteConfig';

export default function Header({ onCalculatorClick, onHomeClick, onNavigate, activeView }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);
  const toggleResources = () => setIsResourcesOpen(!isResourcesOpen);

  const handleNavigation = (view) => {
    onNavigate(view);
    setIsOpen(false);
    setIsResourcesOpen(false);
    window.scrollTo(0, 0);
  };

  const resourceLinks = [
    { id: 'calculator', label: 'Mortgage Calculator', view: 'calculator' },
    { id: 'process', label: 'Mortgage Process Guide', view: 'process-guide' },
    { id: 'documents', label: 'Required Documents', view: 'documents' },
    { id: 'rates', label: 'Current Rates', view: 'current-rates' },
    { id: 'glossary', label: 'Mortgage Glossary', view: 'glossary' },
    { id: 'faq', label: 'FAQ', view: 'faq' }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-md' : 'bg-white shadow-sm'
    }`}>
      {/* Top Bar - Compliance Section with Ensure Home Loans Logo */}
      <div className="bg-gradient-to-r from-blue-50 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            {/* Ensure Home Loans Logo + NMLS - LEFT */}
            <div className="flex items-center gap-3">
              <div className="bg-white px-3 py-1.5 rounded flex items-center gap-2">
                <img 
                  src="images/ensure_home_loan_logo.png" 
                  alt="Ensure Home Loans" 
                  className="h-10 w-auto"
                />
                <div className="text-xs font-semibold text-gray-700 border-l-2 border-orange-500 pl-2">
                  NMLS #1666674
                </div>
              </div>
            </div>

            {/* Loan Officer Info - RIGHT */}
            <div className="flex items-center gap-4 text-sm">
              <div className="hidden md:block text-right">
                <div className="font-bold">{SITE.name}</div>
                <div className="text-xs opacity-90">{SITE.designation} | NMLS #{SITE.disclaimers.nmls.replace('NMLS #', '')}</div>
              </div>
              <div className="flex items-center gap-3">
                <a 
                  href={`tel:${SITE.phone}`}
                  className="hover:opacity-80 transition font-semibold"
                >
                  📞 {SITE.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Brand Name - Mobile Visible */}
          <div 
            onClick={() => handleNavigation('home')}
            className="cursor-pointer hover:opacity-80 transition-opacity"
          >
            <div className="text-xl md:text-2xl font-bold text-blue-600">
              Bright Rate Mortgages
            </div>
            <div className="text-xs text-gray-600 md:hidden">
              {SITE.name} | {SITE.designation}
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => handleNavigation('home')}
              className={`hover:text-blue-600 transition-colors ${
                activeView === 'home' ? 'text-blue-600 font-semibold' : 'text-gray-700'
              }`}
            >
              Home
            </button>

            {/* Resources Dropdown */}
            <div className="relative group">
              <button
                onClick={toggleResources}
                onMouseEnter={() => setIsResourcesOpen(true)}
                className={`flex items-center space-x-1 hover:text-blue-600 transition-colors ${
                  resourceLinks.some(link => link.view === activeView) 
                    ? 'text-blue-600 font-semibold' 
                    : 'text-gray-700'
                }`}
              >
                <span>Resources</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${
                  isResourcesOpen ? 'rotate-180' : ''
                }`} />
              </button>

              {/* Dropdown Menu */}
              {isResourcesOpen && (
                <div 
                  className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-50"
                  onMouseLeave={() => setIsResourcesOpen(false)}
                >
                  {resourceLinks.map((link) => (
                    <button
                      key={link.id}
                      onClick={() => handleNavigation(link.view)}
                      className={`w-full text-left px-4 py-3 hover:bg-blue-50 transition-colors ${
                        activeView === link.view 
                          ? 'bg-blue-50 text-blue-600 font-medium' 
                          : 'text-gray-700'
                      }`}
                    >
                      {link.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => handleNavigation('contact')}
              className={`hover:text-blue-600 transition-colors ${
                activeView === 'contact' ? 'text-blue-600 font-semibold' : 'text-gray-700'
              }`}
            >
              Contact
            </button>

            <button
              onClick={() => window.open(SITE.applyUrl, '_blank')}
              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all font-medium shadow-md"
            >
              Apply Now
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-gray-700 hover:text-blue-600 transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <button
                onClick={() => handleNavigation('home')}
                className={`text-left hover:text-blue-600 transition-colors ${
                  activeView === 'home' ? 'text-blue-600 font-semibold' : 'text-gray-700'
                }`}
              >
                Home
              </button>

              {/* Mobile Resources Dropdown */}
              <div>
                <button
                  onClick={toggleResources}
                  className="w-full flex items-center justify-between text-gray-700 hover:text-blue-600 transition-colors"
                >
                  <span className={resourceLinks.some(link => link.view === activeView) 
                    ? 'text-blue-600 font-semibold' 
                    : ''
                  }>
                    Resources
                  </span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${
                    isResourcesOpen ? 'rotate-180' : ''
                  }`} />
                </button>

                {isResourcesOpen && (
                  <div className="ml-4 mt-2 space-y-2">
                    {resourceLinks.map((link) => (
                      <button
                        key={link.id}
                        onClick={() => handleNavigation(link.view)}
                        className={`block w-full text-left py-2 hover:text-blue-600 transition-colors ${
                          activeView === link.view 
                            ? 'text-blue-600 font-medium' 
                            : 'text-gray-600'
                        }`}
                      >
                        {link.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={() => handleNavigation('contact')}
                className={`text-left hover:text-blue-600 transition-colors ${
                  activeView === 'contact' ? 'text-blue-600 font-semibold' : 'text-gray-700'
                }`}
              >
                Contact
              </button>

              <button
                onClick={() => window.open(SITE.applyUrl, '_blank')}
                className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all font-medium text-center shadow-md"
              >
                Apply Now
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}