import { ChevronRight } from 'lucide-react';
import { SITE } from '../config/siteConfig';

export default function Hero({ onCalculatorClick }) {
  return (
    <section className="pt-40 pb-20 relative overflow-hidden min-h-[600px] flex items-center">
      {/* Background House Image */}
      <div 
        className="absolute inset-0 z-0 pt-20"
        style={{
          backgroundImage: 'url(/images/home_background.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.7)' // Darken for better text readability
        }}
      />
      
      
      
      {/* Content - Centered */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-20 text-center">
        <div className="space-y-6 max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight drop-shadow-2xl">
            Mortgages Made <span className="text-white">Fast & Easy</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/95 drop-shadow-lg font-medium">
            {SITE.description}
          </p>
          
          <p className="text-lg text-white/90 drop-shadow-md">
            Your dream home is just a call away
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button
              onClick={onCalculatorClick}
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition flex items-center justify-center gap-2 shadow-xl hover:shadow-2xl transform hover:scale-105"
            >
              Calculate Now <ChevronRight size={20} />
            </button>
            
            <a
              href={SITE.formUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition text-center backdrop-blur-sm shadow-lg hover:shadow-xl"
            >
              Free Quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}