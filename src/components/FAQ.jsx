import { useState } from 'react';
import { ChevronDown, HelpCircle, Search } from 'lucide-react';
import SITE from '../config/siteConfig';

export default function FAQ({ onBackClick, onCalculatorClick }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [openCategory, setOpenCategory] = useState('Getting Started');
  const [openQuestion, setOpenQuestion] = useState(null);

  const faqCategories = [
    {
      name: 'Getting Started',
      icon: '🏁',
      questions: [
        {
          q: 'How much home can I afford?',
          a: 'A general rule is that your monthly housing payment should not exceed 28% of your gross monthly income. Use our mortgage calculator to get a personalized estimate based on your income, debts, and down payment.'
        },
        {
          q: 'What credit score do I need to buy a home?',
          a: 'Minimum credit scores vary by loan type: Conventional loans typically require 620+, FHA loans accept 580+, and VA loans often approve scores of 580+. However, higher scores qualify for better interest rates.'
        },
        {
          q: 'How much should I save for a down payment?',
          a: 'Down payments typically range from 3.5% (FHA) to 20% (conventional to avoid PMI). For a $300,000 home, that\'s $10,500 to $60,000. First-time buyer programs may offer even lower down payment options.'
        },
        {
          q: 'Should I get pre-qualified or pre-approved?',
          a: 'Pre-approval is stronger and recommended. Pre-qualification is an informal estimate based on self-reported information, while pre-approval involves a full credit check and documentation review, giving you a conditional commitment from a lender.'
        }
      ]
    },
    {
      name: 'Application Process',
      icon: '📝',
      questions: [
        {
          q: 'How long does the mortgage application process take?',
          a: 'Typically 30-45 days from application to closing. This includes pre-approval (3-5 days), home search (variable), loan processing (1-2 weeks), underwriting (1-2 weeks), and closing (1-2 hours).'
        },
        {
          q: 'What documents do I need to apply?',
          a: 'You\'ll need: government-issued ID, 2 years of W-2s and tax returns, recent pay stubs, 2-3 months of bank statements, employment verification, and information about debts and assets. Self-employed applicants need additional business documentation.'
        },
        {
          q: 'Can I apply for a mortgage with my spouse or partner?',
          a: 'Yes! Applying jointly can increase your combined income and buying power. However, both applicants\' credit scores and debts will be considered. Sometimes applying individually may be better if one person has poor credit.'
        },
        {
          q: 'What happens during underwriting?',
          a: 'Underwriting is the detailed review process where a loan underwriter verifies all your financial information, reviews the property appraisal, checks your credit history, and determines if you meet lending guidelines. They may request additional documentation during this phase.'
        }
      ]
    },
    {
      name: 'Rates & Payments',
      icon: '💰',
      questions: [
        {
          q: 'What\'s the difference between interest rate and APR?',
          a: 'Interest rate is the cost of borrowing principal. APR (Annual Percentage Rate) includes the interest rate plus other costs like origination fees and mortgage insurance, giving you the true cost of the loan annually.'
        },
        {
          q: 'Should I choose a fixed or adjustable rate?',
          a: 'Fixed-rate mortgages have consistent payments for the loan term, providing stability and predictability. ARMs offer lower initial rates that adjust periodically. Choose fixed if you plan to stay long-term, ARM if you\'ll move within a few years.'
        },
        {
          q: 'What are mortgage points and should I buy them?',
          a: 'Points are prepaid interest - each point costs 1% of the loan amount and typically lowers your rate by about 0.25%. Buy points if you plan to keep the loan long enough to recoup the upfront cost through monthly savings (usually 5-7 years).'
        },
        {
          q: 'Can I lock in my interest rate?',
          a: 'Yes! Rate locks typically last 30-60 days and guarantee your interest rate during the loan process. This protects you from rate increases while your application is processed. Most lenders offer rate locks at no cost.'
        }
      ]
    },
    {
      name: 'Loan Types',
      icon: '🏠',
      questions: [
        {
          q: 'What is an FHA loan?',
          a: 'FHA loans are insured by the Federal Housing Administration and designed for first-time buyers or those with lower credit scores. They require just 3.5% down (with 580+ credit score) and have more flexible qualification standards, but require mortgage insurance.'
        },
        {
          q: 'Who qualifies for a VA loan?',
          a: 'VA loans are available to active-duty military, veterans, and eligible surviving spouses. They offer 0% down payment, no mortgage insurance, competitive rates, and limited closing costs. You\'ll need a Certificate of Eligibility from the VA.'
        },
        {
          q: 'What is a jumbo loan?',
          a: 'Jumbo loans exceed conforming loan limits ($766,550 in 2024 for most areas). They typically require higher credit scores (700+), larger down payments (10-20%), more cash reserves, and may have slightly higher interest rates.'
        },
        {
          q: 'Should I refinance my mortgage?',
          a: 'Consider refinancing if: rates have dropped 0.75-1% below your current rate, you want to switch from ARM to fixed, you need to remove PMI, or you want to tap home equity. Factor in closing costs (2-5% of loan) when calculating break-even point.'
        }
      ]
    },
    {
      name: 'Costs & Fees',
      icon: '💵',
      questions: [
        {
          q: 'What are closing costs?',
          a: 'Closing costs are fees paid at closing, typically 2-5% of the purchase price. They include: loan origination fee, appraisal fee, title insurance, attorney fees, recording fees, prepaid taxes and insurance, and various lender charges.'
        },
        {
          q: 'What is Private Mortgage Insurance (PMI)?',
          a: 'PMI is insurance that protects the lender if you default on your loan. It\'s required when your down payment is less than 20% on conventional loans. PMI typically costs 0.5-1% of the loan amount annually and can be removed once you reach 20% equity.'
        },
        {
          q: 'Can the seller pay my closing costs?',
          a: 'Yes, sellers can contribute to closing costs through seller concessions, typically 3-6% of the purchase price depending on loan type and down payment. This is negotiated as part of the purchase agreement.'
        },
        {
          q: 'What is an escrow account?',
          a: 'An escrow account holds funds for property taxes and homeowners insurance. Your lender collects monthly payments along with your mortgage payment and pays these bills on your behalf when due. This ensures taxes and insurance stay current.'
        }
      ]
    },
    {
      name: 'Property & Appraisal',
      icon: '🏡',
      questions: [
        {
          q: 'Why do I need a home appraisal?',
          a: 'Lenders require appraisals to verify the property is worth at least the purchase price. An independent appraiser evaluates the home\'s condition, compares it to recent sales of similar properties, and provides a professional valuation. This protects both you and the lender.'
        },
        {
          q: 'What happens if the appraisal comes in low?',
          a: 'If the appraisal is below the purchase price, you have several options: negotiate a lower price with the seller, make up the difference in cash, challenge the appraisal with additional comparable sales, or walk away if you have an appraisal contingency.'
        },
        {
          q: 'Do I need a home inspection?',
          a: 'While not required by lenders, home inspections are highly recommended. A professional inspector evaluates the home\'s structure, systems, and components, identifying potential issues. This typically costs $300-500 and can save thousands in unexpected repairs.'
        },
        {
          q: 'What types of properties can I buy with a mortgage?',
          a: 'Most mortgages are available for single-family homes, condos, townhomes, and 2-4 unit properties. Investment properties and vacation homes have different requirements. Manufactured homes may require specialized financing.'
        }
      ]
    },
    {
      name: 'Special Situations',
      icon: '⚠️',
      questions: [
        {
          q: 'Can I get a mortgage if I\'m self-employed?',
          a: 'Yes! Self-employed borrowers need 2 years of tax returns, profit & loss statements, and business bank statements. Lenders average your income over 2 years. Keep business and personal finances separate and maintain detailed records.'
        },
        {
          q: 'Can I buy a home with student loan debt?',
          a: 'Yes, but student loans affect your debt-to-income ratio. Lenders count either your actual monthly payment or 0.5-1% of the balance, whichever is higher. Income-driven repayment plans showing $0 payments may still count as debt.'
        },
        {
          q: 'How does bankruptcy affect my ability to get a mortgage?',
          a: 'Waiting periods vary: Chapter 7 bankruptcy requires 2-4 years wait, Chapter 13 requires 2-4 years. FHA loans have shorter waiting periods than conventional. You\'ll need to rebuild credit and demonstrate financial responsibility.'
        },
        {
          q: 'Can I use gift money for my down payment?',
          a: 'Yes! Gift funds from family members are acceptable for down payments. You\'ll need a gift letter stating the money is a gift (not a loan), documentation of the transfer, and proof of the donor\'s ability to give the funds.'
        }
      ]
    }
  ];

  const filteredCategories = faqCategories.map(category => ({
    ...category,
    questions: category.questions.filter(q => 
      q.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.a.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  const toggleQuestion = (categoryName, questionIndex) => {
    const key = `${categoryName}-${questionIndex}`;
    setOpenQuestion(openQuestion === key ? null : key);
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
          <div className="flex items-center space-x-4 mb-4">
            <HelpCircle className="w-12 h-12" />
            <h1 className="text-4xl md:text-5xl font-bold">Frequently Asked Questions</h1>
          </div>
          <p className="text-xl text-blue-100 max-w-3xl">
            Find answers to common questions about mortgages, the application process, and home buying.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Search Bar */}
        <div className="mb-12">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search questions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none text-lg"
            />
          </div>
        </div>

        {/* Category Navigation */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-3">
            {faqCategories.map(category => (
              <button
                key={category.name}
                onClick={() => {
                  setOpenCategory(category.name);
                  setSearchTerm('');
                }}
                className={`px-6 py-3 rounded-lg font-semibold transition-all flex items-center space-x-2 ${
                  openCategory === category.name
                    ? 'bg-blue-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-blue-50 border border-gray-200'
                }`}
              >
                <span className="text-xl">{category.icon}</span>
                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Content */}
        <div className="max-w-4xl mx-auto">
          {filteredCategories.length === 0 ? (
            <div className="text-center py-16">
              <HelpCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-xl text-gray-500">No questions found matching your search.</p>
            </div>
          ) : (
            filteredCategories.map(category => (
              (!searchTerm && category.name !== openCategory) ? null : (
                <div key={category.name} className="mb-12">
                  {searchTerm && (
                    <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                      <span className="text-3xl mr-3">{category.icon}</span>
                      {category.name}
                    </h2>
                  )}
                  
                  <div className="space-y-4">
                    {category.questions.map((item, idx) => {
                      const isOpen = openQuestion === `${category.name}-${idx}`;
                      return (
                        <div 
                          key={idx}
                          className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all overflow-hidden"
                        >
                          <button
                            onClick={() => toggleQuestion(category.name, idx)}
                            className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                          >
                            <span className="text-lg font-semibold text-gray-900 pr-4">
                              {item.q}
                            </span>
                            <ChevronDown 
                              className={`w-6 h-6 text-blue-600 flex-shrink-0 transition-transform ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                          
                          {isOpen && (
                            <div className="px-6 pb-5 pt-2">
                              <div className="border-t border-gray-100 pt-4">
                                <p className="text-gray-700 leading-relaxed">{item.a}</p>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )
            ))
          )}
        </div>

        {/* Quick Actions */}
        <div className="mt-16 grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="bg-blue-50 rounded-xl p-8 text-center">
            <div className="text-4xl mb-4">🧮</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Calculate Your Payment</h3>
            <p className="text-gray-600 mb-6">
              Use our mortgage calculator to estimate your monthly payments based on current rates.
            </p>
            <button
              onClick={onCalculatorClick}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Open Calculator
            </button>
          </div>

          <div className="bg-green-50 rounded-xl p-8 text-center">
            <div className="text-4xl mb-4">💬</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Still Have Questions?</h3>
            <p className="text-gray-600 mb-6">
              Our mortgage experts are here to help answer any questions you may have.
            </p>
            <button
              onClick={() => window.open('https://forms.google.com/your-form', '_blank')}
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Contact Us
            </button>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Get pre-approved in as little as 24 hours and start shopping for your dream home with confidence.
          </p>
          <button
            onClick={() => window.open(SITE.applyUrl, '_blank')}
            className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors text-lg shadow-lg"
          >
            Get Pre-Approved Now
          </button>
        </div>
      </div>
    </div>
  );
}