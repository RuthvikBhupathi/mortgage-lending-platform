import { DollarSign, ChevronRight } from 'lucide-react';
import { SITE } from '../config/siteConfig';

export default function Services() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Find the Right Loan for You</h2>
          <p className="text-xl text-gray-700">Helping people with their home mortgage and lending needs</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SITE.services.map((service) => (
            <div key={service.id} className="bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <DollarSign className="text-blue-600" size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-700 mb-4">{service.description}</p>
              <button className="text-blue-600 font-semibold hover:text-blue-700 flex items-center gap-2">
                Learn more <ChevronRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}