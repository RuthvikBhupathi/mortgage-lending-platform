import { SITE } from '../config/siteConfig';

export default function Contact() {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-4xl font-bold mb-6">Goodbye Paperwork. Hello Quick Approval.</h2>
        <p className="text-xl mb-8 opacity-90">Save Your Time & Apply Online. Guaranteed Lowest Rates!</p>
        
        <a
          href={SITE.formUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition text-lg"
        >
          Apply Now
        </a>
      </div>
    </section>
  );
}