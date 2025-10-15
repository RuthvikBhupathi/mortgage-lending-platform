import { SITE } from '../config/siteConfig';

export default function Contact({ onContactClick }) {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          {SITE.cta.contact.headline}
        </h2>
        <p className="text-xl text-blue-100 mb-8">
          {SITE.cta.contact.subheadline}
        </p>
        <button 
          onClick={() => window.open(SITE.applyUrl, '_blank')}
          className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors inline-block"
        >
          {SITE.cta.contact.buttonText}
        </button>
      </div>
    </section>
  );
}