import { SITE } from '../config/siteConfig';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h4 className="font-bold mb-1 text-lg">{SITE.name}</h4>
            <p className="text-gray-400">{SITE.designation}</p>
            <p className="text-gray-400">{SITE.disclaimers.nmls}</p>
            <p className="text-gray-400">{SITE.tagline}</p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-lg">Services</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              {SITE.services.map((service) => (
                <li key={service.id}>{service.title}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-lg">Contact</h4>
            <div className="space-y-2 text-gray-400 text-sm">
              <p>📞 {SITE.phone}</p>
              <p>📧 {SITE.email}</p>
              <p>📍 {SITE.location}</p>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2025 {SITE.name}. All rights reserved.</p>
          <p className="mt-2 text-xs">{SITE.disclaimers.calculator}</p>
        </div>
      </div>
    </footer>
  );
}