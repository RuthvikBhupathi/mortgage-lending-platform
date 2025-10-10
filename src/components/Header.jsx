import { SITE } from '../config/siteConfig';

export default function Header({ onCalculatorClick, onHomeClick }) {
  return (
    <nav className="fixed w-full bg-white shadow-sm z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center h-16">
          <button 
            onClick={onHomeClick}
            className="font-bold text-2xl text-blue-600 hover:text-blue-700 transition"
          >
            {SITE.name}
          </button>
          <div className="hidden md:flex gap-8">
            <button 
              onClick={onHomeClick}
              className="text-gray-700 hover:text-blue-600 transition font-medium"
            >
              Home
            </button>
            <button 
              onClick={onCalculatorClick}
              className="text-gray-700 hover:text-blue-600 transition font-medium"
            >
              Calculator
            </button>
            <a 
              href={SITE.formUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gray-700 hover:text-blue-600 transition font-medium"
            >
              Contact
            </a>
          </div>
          <button
            onClick={onCalculatorClick}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium"
          >
            Calculate
          </button>
        </div>
      </div>
    </nav>
  );
}