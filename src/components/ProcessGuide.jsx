import { CheckCircle, FileText, Search, DollarSign, Home, Key } from 'lucide-react';
import SITE from '../config/siteConfig';

export default function ProcessGuide({ onBackClick }) {
  const steps = [
    {
      id: 1,
      title: 'Pre-Qualification',
      icon: Search,
      duration: '1-2 Days',
      description: 'Get an estimate of how much you can borrow based on your financial information.',
      tasks: [
        'Provide basic financial information',
        'Receive estimated loan amount',
        'Understand your budget',
        'No impact on credit score'
      ],
      tips: 'Pre-qualification is quick and helps you understand your buying power before house hunting.'
    },
    {
      id: 2,
      title: 'Pre-Approval',
      icon: FileText,
      duration: '3-5 Days',
      description: 'Get a conditional commitment from a lender for a specific loan amount.',
      tasks: [
        'Submit formal mortgage application',
        'Provide financial documents',
        'Credit check performed',
        'Receive pre-approval letter'
      ],
      tips: 'Pre-approval strengthens your offer and shows sellers you\'re a serious buyer.'
    },
    {
      id: 3,
      title: 'House Hunting',
      icon: Home,
      duration: 'Variable',
      description: 'Find your dream home within your pre-approved budget.',
      tasks: [
        'Work with real estate agent',
        'View properties',
        'Make an offer',
        'Negotiate terms'
      ],
      tips: 'Stay within your pre-approved amount and consider additional costs like taxes and insurance.'
    },
    {
      id: 4,
      title: 'Loan Processing',
      icon: DollarSign,
      duration: '1-2 Weeks',
      description: 'Your loan application is reviewed and verified in detail.',
      tasks: [
        'Submit additional documents',
        'Property appraisal ordered',
        'Title search conducted',
        'Underwriter reviews application'
      ],
      tips: 'Respond quickly to any document requests to keep the process moving smoothly.'
    },
    {
      id: 5,
      title: 'Underwriting',
      icon: CheckCircle,
      duration: '1-2 Weeks',
      description: 'Final review and approval of your loan application.',
      tasks: [
        'Underwriter verifies all information',
        'Conditions may be requested',
        'Final approval decision made',
        'Clear to close issued'
      ],
      tips: 'Avoid making major purchases or changes to your credit during this time.'
    },
    {
      id: 6,
      title: 'Closing',
      icon: Key,
      duration: '1-2 Hours',
      description: 'Sign final documents and receive the keys to your new home.',
      tasks: [
        'Review closing disclosure',
        'Sign loan documents',
        'Pay closing costs',
        'Receive keys to your home'
      ],
      tips: 'Review all documents carefully before signing and bring a valid ID and certified funds.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={onBackClick}
            className="mb-6 text-white hover:text-blue-100 transition-colors flex items-center space-x-2"
          >
            <span>←</span>
            <span>Back to Home</span>
          </button>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">The Mortgage Process</h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            A step-by-step guide to help you understand and navigate the home loan journey from start to finish.
          </p>
        </div>
      </div>

      {/* Timeline */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.id} className="relative">
                {/* Connecting Line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute left-12 top-24 w-0.5 h-full bg-blue-200" />
                )}

                <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-8">
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Icon & Number */}
                    <div className="flex-shrink-0">
                      <div className="relative">
                        <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white shadow-lg">
                          <Icon className="w-10 h-10" />
                        </div>
                        <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center text-blue-600 font-bold shadow border-2 border-blue-600">
                          {step.id}
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                        <h3 className="text-2xl font-bold text-gray-900">{step.title}</h3>
                        <span className="inline-block mt-2 md:mt-0 text-sm font-semibold text-blue-600 bg-blue-50 px-4 py-2 rounded-full">
                          {step.duration}
                        </span>
                      </div>

                      <p className="text-gray-600 mb-6 text-lg">{step.description}</p>

                      <div className="grid md:grid-cols-2 gap-6">
                        {/* Tasks */}
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                            <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                            Key Tasks
                          </h4>
                          <ul className="space-y-2">
                            {step.tasks.map((task, idx) => (
                              <li key={idx} className="flex items-start text-gray-600">
                                <span className="text-blue-500 mr-2 mt-1">•</span>
                                <span>{task}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Tips */}
                        <div>
                          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                            <h4 className="font-semibold text-blue-900 mb-2">💡 Pro Tip</h4>
                            <p className="text-blue-800 text-sm">{step.tips}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Our experienced loan officers are here to guide you through every step of the process.
          </p>
          <button
            onClick={() => window.open(SITE.applyUrl, '_blank')}
            className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors text-lg shadow-lg"
          >
            Start Your Application
          </button>
        </div>
      </div>
    </div>
  );
}