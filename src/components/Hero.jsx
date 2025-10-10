import { ChevronRight } from 'lucide-react';
import { SITE } from '../config/siteConfig';

export default function Hero({ onCalculatorClick }) {
  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Mortgages Made <span className="text-blue-600">Fast & Easy</span>
            </h1>
            <p className="text-xl text-gray-700">
              {SITE.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onCalculatorClick}
                className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2"
              >
                Calculate Now <ChevronRight size={20} />
              </button>
              
              <a
                href={SITE.formUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition text-center"
              >
                Free Quote
              </a>
            </div>
          </div>
          <div className="hidden md:flex bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl h-96 items-center justify-center text-white text-center p-8">
            <div className="text-lg font-semibold">{SITE.tagline}</div>
          </div>
        </div>
      </div>
    </section>
  );
}