import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Building, FileText, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { SITE } from '../config/siteConfig';

export default function ContactPage({ onBackClick }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  
  const [submitStatus, setSubmitStatus] = useState({
    status: 'idle', // 'idle' | 'loading' | 'success' | 'error'
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus({ status: 'loading', message: '' });

    try {
      // Google Form submission using form action URL
      const formUrl = SITE.formUrl;
      
      // Create form data for Google Forms
      const googleFormData = new FormData();
      googleFormData.append(SITE.formEntryIds.name, formData.name);
      googleFormData.append(SITE.formEntryIds.phone, formData.phone);
      googleFormData.append(SITE.formEntryIds.email, formData.email);
      googleFormData.append(SITE.formEntryIds.message, formData.message);;

      // Submit to Google Forms (no-cors mode)
      await fetch(formUrl, {
        method: 'POST',
        body: googleFormData,
        mode: 'no-cors'
      });

      // Success state
      setSubmitStatus({
        status: 'success',
        message: 'Thank you! Your message has been sent successfully. We\'ll get back to you soon.'
      });

      // Reset form
      setFormData({
        name: '',
        phone: '',
        email: '',
        message: ''
      });

      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus({ status: 'idle', message: '' });
      }, 5000);

    } catch (error) {
      setSubmitStatus({
        status: 'error',
        message: 'Oops! Something went wrong. Please try again or call us directly.'
      });
      console.error('Form submission error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Back Button */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={onBackClick}
            className="flex items-center text-blue-600 hover:text-blue-700 font-medium"
          >
            <span className="mr-2">←</span> Back to Home
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Ready to start your mortgage journey? We're here to help you every step of the way.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Left Column - Contact Information */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Contact Information</h2>
            
            {/* Company Info Cards */}
            <div className="space-y-6">
              
              {/* Address */}
              <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <MapPin className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Office Location</h3>
                    <p className="text-gray-600">
                      {SITE.address.street}<br />
                      {SITE.address.city}, {SITE.address.state} {SITE.address.zip}<br />
                      {SITE.address.country}
                    </p>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <Phone className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Phone</h3>
                    <a 
                      href={`tel:${SITE.phone}`}
                      className="text-blue-600 hover:text-blue-700 font-medium"
                    >
                      {SITE.phone}
                    </a>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <Mail className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Email</h3>
                    <a 
                      href={`mailto:${SITE.email}`}
                      className="text-blue-600 hover:text-blue-700 font-medium"
                    >
                      {SITE.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Business Hours */}
              <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <Clock className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Business Hours</h3>
                    <p className="text-gray-600">
                      {SITE.hours.weekdays}<br />
                      {SITE.hours.saturday}<br />
                      {SITE.hours.sunday}<br />
                      <span className="text-sm text-gray-500">{SITE.hours.timezone}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* License Info */}
              <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <FileText className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">License Information</h3>
                    <p className="text-gray-600">
                      {SITE.disclaimers.nmls}<br />
                      {SITE.disclaimers.ensureHomeLoans}<br />
                      {SITE.disclaimers.license}
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Send Us a Message</h2>
            
            <div className="bg-white p-8 rounded-lg shadow-md border border-gray-200">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name Field */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="John Doe"
                  />
                </div>

                {/* Phone Field */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="(555) 123-4567"
                  />
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="john@example.com"
                  />
                </div>

                {/* Message Field */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows="6"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    placeholder="Tell us about your mortgage needs..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitStatus.status === 'loading'}
                  className="w-full bg-blue-600 text-white px-6 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center disabled:bg-blue-400 disabled:cursor-not-allowed"
                >
                  {submitStatus.status === 'loading' ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5 mr-2" />
                      Send Message
                    </>
                  )}
                </button>

                {/* Status Messages */}
                {submitStatus.status === 'success' && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                    <p className="text-green-800">{submitStatus.message}</p>
                  </div>
                )}

                {submitStatus.status === 'error' && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start">
                    <AlertCircle className="h-5 w-5 text-red-600 mr-3 flex-shrink-0 mt-0.5" />
                    <p className="text-red-800">{submitStatus.message}</p>
                  </div>
                )}

              </form>
            </div>

            {/* Additional Info */}
            <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-800">
                <strong>Privacy Notice:</strong> Your information is secure and will only be used to respond to your inquiry. 
                We respect your privacy and never share your data with third parties.
              </p>
            </div>
          </div>

        </div>

        {/* Map Section */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Find Us On The Map</h2>
          
          <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
            <div className="aspect-w-16 aspect-h-9">
              <iframe
                title="Office Location"
                src={`https://www.google.com/maps/embed/v1/place?key=${SITE.googleMapsApiKey || 'YOUR_API_KEY'}&q=${encodeURIComponent(SITE.address.street + ', ' + SITE.address.city + ', ' + SITE.address.state + ' ' + SITE.address.zip)}&zoom=15`}
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
              ></iframe>
            </div>
          </div>

          <div className="mt-4 text-center">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.address.street + ', ' + SITE.address.city + ', ' + SITE.address.state + ' ' + SITE.address.zip)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
            >
              <MapPin className="h-5 w-5 mr-2" />
              Open in Google Maps
            </a>
          </div>
        </div>

        {/* Call to Action Banner */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg shadow-lg p-8 text-center text-white">
          <Building className="h-12 w-12 mx-auto mb-4 opacity-90" />
          <h3 className="text-2xl font-bold mb-4">Prefer to Talk?</h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Our loan officers are standing by to answer your questions and help you find the perfect mortgage solution.
          </p>
          <a
            href={`tel:${SITE.phone}`}
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
          >
            Call Now: {SITE.phone}
          </a>
        </div>

      </div>
    </div>
  );
}