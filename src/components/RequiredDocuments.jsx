import { FileText, Briefcase, Home, CreditCard, TrendingUp, Shield } from 'lucide-react';

export default function RequiredDocuments({ onBackClick }) {
  const documentCategories = [
    {
      id: 1,
      title: 'Personal Identification',
      icon: Shield,
      color: 'blue',
      documents: [
        'Valid government-issued photo ID (Driver\'s License or Passport)',
        'Social Security card or number',
        'Proof of residency (if applicable)',
        'Green card or work visa (for non-citizens)'
      ],
      notes: 'Ensure your ID is current and not expired'
    },
    {
      id: 2,
      title: 'Income Verification',
      icon: Briefcase,
      color: 'green',
      documents: [
        'Last 2 years of W-2 forms',
        'Most recent 2 pay stubs (covering 30 days)',
        'Last 2 years of tax returns (all schedules)',
        'Proof of other income (alimony, bonuses, commissions)',
        'For self-employed: Business tax returns, P&L statements, balance sheets'
      ],
      notes: 'Self-employed borrowers need additional documentation'
    },
    {
      id: 3,
      title: 'Asset Documentation',
      icon: TrendingUp,
      color: 'purple',
      documents: [
        'Last 2-3 months of bank statements (all pages)',
        'Investment account statements',
        'Retirement account statements (401k, IRA)',
        'Gift letter (if receiving gift funds)',
        'Documentation for any large deposits'
      ],
      notes: 'Lenders need to verify you have funds for down payment and closing costs'
    },
    {
      id: 4,
      title: 'Credit Information',
      icon: CreditCard,
      color: 'red',
      documents: [
        'List of all credit accounts',
        'Explanation letters for any credit issues',
        'Proof of disputed accounts (if applicable)',
        'Bankruptcy discharge papers (if applicable)',
        'Divorce decree (if applicable)'
      ],
      notes: 'Lender will pull credit report, but you should review yours first'
    },
    {
      id: 5,
      title: 'Property Information',
      icon: Home,
      color: 'indigo',
      documents: [
        'Purchase agreement/sales contract',
        'Homeowners insurance quote',
        'HOA documents (if applicable)',
        'Property tax information',
        'Condo/co-op documents (if applicable)'
      ],
      notes: 'Required after you have an accepted offer on a property'
    },
    {
      id: 6,
      title: 'Additional Documents',
      icon: FileText,
      color: 'orange',
      documents: [
        'Rental history (last 2 years)',
        'Explanation of employment gaps',
        'Child support/alimony documents',
        'VA Certificate of Eligibility (for VA loans)',
        'Student loan documentation',
        'Any other requested documents by lender'
      ],
      notes: 'Your loan officer may request additional items specific to your situation'
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      blue: {
        gradient: 'from-blue-500 to-blue-600',
        border: 'border-blue-500',
        bg: 'bg-blue-50',
        text: 'text-blue-500',
        check: '✓'
      },
      green: {
        gradient: 'from-green-500 to-green-600',
        border: 'border-green-500',
        bg: 'bg-green-50',
        text: 'text-green-500',
        check: '✓'
      },
      purple: {
        gradient: 'from-purple-500 to-purple-600',
        border: 'border-purple-500',
        bg: 'bg-purple-50',
        text: 'text-purple-500',
        check: '✓'
      },
      red: {
        gradient: 'from-red-500 to-red-600',
        border: 'border-red-500',
        bg: 'bg-red-50',
        text: 'text-red-500',
        check: '✓'
      },
      indigo: {
        gradient: 'from-indigo-500 to-indigo-600',
        border: 'border-indigo-500',
        bg: 'bg-indigo-50',
        text: 'text-indigo-500',
        check: '✓'
      },
      orange: {
        gradient: 'from-orange-500 to-orange-600',
        border: 'border-orange-500',
        bg: 'bg-orange-50',
        text: 'text-orange-500',
        check: '✓'
      }
    };
    return colorMap[color];
  };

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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Required Mortgage Documents</h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            Be prepared with this comprehensive checklist of documents needed for your mortgage application.
          </p>
        </div>
      </div>

      {/* Quick Tips Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg mb-12">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">📋 Document Preparation Tips</h3>
          <ul className="space-y-2 text-blue-800">
            <li className="flex items-start">
              <span className="text-blue-500 mr-2">•</span>
              <span>Gather documents early to avoid delays in the approval process</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-500 mr-2">•</span>
              <span>Make copies or scan all documents before submitting</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-500 mr-2">•</span>
              <span>Provide complete documents (all pages) to prevent back-and-forth requests</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-500 mr-2">•</span>
              <span>Contact your loan officer if you're unsure about any requirements</span>
            </li>
          </ul>
        </div>

        {/* Document Categories */}
        <div className="grid md:grid-cols-2 gap-8">
          {documentCategories.map((category) => {
            const Icon = category.icon;
            const colors = getColorClasses(category.color);
            
            return (
              <div 
                key={category.id}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden"
              >
                {/* Header */}
                <div className={`bg-gradient-to-r ${colors.gradient} p-6`}>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">{category.title}</h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <ul className="space-y-3 mb-6">
                    {category.documents.map((doc, idx) => (
                      <li key={idx} className="flex items-start text-gray-700">
                        <span className={`${colors.text} mr-3 mt-1 font-bold`}>{colors.check}</span>
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Notes */}
                  <div className={`${colors.bg} border-l-4 ${colors.border} p-4 rounded`}>
                    <p className="text-sm text-gray-700">
                      <span className="font-semibold">Note:</span> {category.notes}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Download Checklist CTA */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8 md:p-12 text-center">
          <FileText className="w-16 h-16 text-blue-600 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Need a Printable Checklist?</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Download our comprehensive document checklist to keep track of everything you need for your mortgage application.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => window.print()}
              className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Print This Page
            </button>
            <button
              onClick={() => window.open('https://forms.google.com/your-form', '_blank')}
              className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Start Application
            </button>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              {
                q: 'Do I need to provide original documents?',
                a: 'No, copies or scanned documents are typically acceptable. Your lender will verify authenticity through other channels.'
              },
              {
                q: 'What if I don\'t have all the documents?',
                a: 'Contact your loan officer immediately. They can guide you on acceptable alternatives or help you obtain missing documents.'
              },
              {
                q: 'How long does document review take?',
                a: 'Initial review typically takes 2-3 business days. Additional requests may extend this timeline.'
              },
              {
                q: 'Can I submit documents electronically?',
                a: 'Yes! Most lenders accept secure electronic document submission through their portal.'
              }
            ].map((faq, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow-md p-6">
                <h4 className="font-semibold text-gray-900 mb-2">{faq.q}</h4>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}