import { useState } from 'react';
import { Search, BookOpen } from 'lucide-react';
import SITE from '../config/siteConfig';

export default function MortgageGlossary({ onBackClick, onContactClick  }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLetter, setSelectedLetter] = useState('All');

  const glossaryTerms = [
    {
      term: 'Adjustable-Rate Mortgage (ARM)',
      definition: 'A mortgage with an interest rate that can change periodically based on changes in a corresponding financial index.',
      category: 'Loan Types'
    },
    {
      term: 'Amortization',
      definition: 'The gradual repayment of a mortgage loan through regular scheduled payments that include both principal and interest.',
      category: 'Payment Terms'
    },
    {
      term: 'Annual Percentage Rate (APR)',
      definition: 'The yearly cost of a mortgage, including interest, mortgage insurance, and loan origination fees, expressed as a percentage.',
      category: 'Rates & Fees'
    },
    {
      term: 'Appraisal',
      definition: 'A professional opinion of the market value of a property, typically required by lenders before approving a mortgage.',
      category: 'Process'
    },
    {
      term: 'Closing Costs',
      definition: 'Fees and expenses paid at the closing of a real estate transaction, typically 2-5% of the purchase price.',
      category: 'Costs'
    },
    {
      term: 'Conforming Loan',
      definition: 'A mortgage that meets the guidelines set by Fannie Mae and Freddie Mac, with a loan limit of $766,550 (2024).',
      category: 'Loan Types'
    },
    {
      term: 'Debt-to-Income Ratio (DTI)',
      definition: 'The percentage of gross monthly income that goes toward paying debts. Lenders typically prefer DTI below 43%.',
      category: 'Qualification'
    },
    {
      term: 'Down Payment',
      definition: 'The initial upfront payment made when purchasing a home, typically expressed as a percentage of the purchase price.',
      category: 'Costs'
    },
    {
      term: 'Escrow',
      definition: 'An account held by the lender to pay property taxes and insurance on behalf of the borrower.',
      category: 'Process'
    },
    {
      term: 'Fixed-Rate Mortgage',
      definition: 'A mortgage with an interest rate that remains constant throughout the life of the loan.',
      category: 'Loan Types'
    },
    {
      term: 'FHA Loan',
      definition: 'A government-insured mortgage insured by the Federal Housing Administration, requiring a minimum 3.5% down payment.',
      category: 'Loan Types'
    },
    {
      term: 'Home Equity',
      definition: 'The difference between the current market value of your home and the amount you owe on your mortgage.',
      category: 'Financial Terms'
    },
    {
      term: 'Homeowners Insurance',
      definition: 'Insurance that protects your home and belongings against damage or theft, required by most lenders.',
      category: 'Insurance'
    },
    {
      term: 'Interest Rate',
      definition: 'The percentage charged by a lender for borrowing money, typically expressed as an annual percentage.',
      category: 'Rates & Fees'
    },
    {
      term: 'Jumbo Loan',
      definition: 'A mortgage that exceeds the conforming loan limits set by Fannie Mae and Freddie Mac.',
      category: 'Loan Types'
    },
    {
      term: 'Loan-to-Value Ratio (LTV)',
      definition: 'The ratio of the loan amount to the appraised value of the property, expressed as a percentage.',
      category: 'Qualification'
    },
    {
      term: 'Origination Fee',
      definition: 'A fee charged by the lender for processing a new loan application, typically 0.5-1% of the loan amount.',
      category: 'Rates & Fees'
    },
    {
      term: 'PITI',
      definition: 'Principal, Interest, Taxes, and Insurance - the four components of a typical monthly mortgage payment.',
      category: 'Payment Terms'
    },
    {
      term: 'Points',
      definition: 'Prepaid interest charged by lenders to lower the interest rate on a mortgage. One point equals 1% of the loan amount.',
      category: 'Rates & Fees'
    },
    {
      term: 'Pre-Approval',
      definition: 'A lender\'s conditional commitment to lend a specific amount based on a preliminary review of credit and finances.',
      category: 'Process'
    },
    {
      term: 'Pre-Qualification',
      definition: 'An informal estimate of how much you can borrow based on self-reported financial information.',
      category: 'Process'
    },
    {
      term: 'Principal',
      definition: 'The amount of money borrowed or the amount still owed on a loan, separate from interest.',
      category: 'Payment Terms'
    },
    {
      term: 'Private Mortgage Insurance (PMI)',
      definition: 'Insurance required by lenders when down payment is less than 20%, protecting the lender if you default.',
      category: 'Insurance'
    },
    {
      term: 'Refinancing',
      definition: 'Replacing an existing mortgage with a new loan, typically to get a lower interest rate or change loan terms.',
      category: 'Loan Types'
    },
    {
      term: 'Title Insurance',
      definition: 'Insurance that protects against loss from defects in title or ownership of the property.',
      category: 'Insurance'
    },
    {
      term: 'Underwriting',
      definition: 'The process of evaluating a loan application to determine the risk of lending to the borrower.',
      category: 'Process'
    },
    {
      term: 'VA Loan',
      definition: 'A mortgage guaranteed by the Department of Veterans Affairs for eligible veterans, requiring no down payment.',
      category: 'Loan Types'
    }
  ];

  // Get unique first letters
  const letters = ['All', ...new Set(glossaryTerms.map(t => t.term[0].toUpperCase()).sort())];

  // Filter terms
  const filteredTerms = glossaryTerms.filter(term => {
    const matchesSearch = term.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         term.definition.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLetter = selectedLetter === 'All' || term.term[0].toUpperCase() === selectedLetter;
    return matchesSearch && matchesLetter;
  });

  // Group by letter
  const groupedTerms = filteredTerms.reduce((acc, term) => {
    const letter = term.term[0].toUpperCase();
    if (!acc[letter]) acc[letter] = [];
    acc[letter].push(term);
    return acc;
  }, {});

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
            <BookOpen className="w-12 h-12" />
            <h1 className="text-4xl md:text-5xl font-bold">Mortgage Glossary</h1>
          </div>
          <p className="text-xl text-blue-100 max-w-3xl">
            Your comprehensive guide to understanding mortgage terminology and industry jargon.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search terms or definitions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none text-lg"
            />
          </div>
        </div>

        {/* Letter Filter */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-2">
            {letters.map(letter => (
              <button
                key={letter}
                onClick={() => setSelectedLetter(letter)}
                className={`w-10 h-10 rounded-lg font-semibold transition-colors ${
                  selectedLetter === letter
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-blue-50 border border-gray-200'
                }`}
              >
                {letter}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="text-center mb-8">
          <p className="text-gray-600">
            Showing <span className="font-semibold text-blue-600">{filteredTerms.length}</span> term{filteredTerms.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Glossary Terms */}
        {Object.keys(groupedTerms).length === 0 ? (
          <div className="text-center py-16">
            <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-xl text-gray-500">No terms found matching your search.</p>
          </div>
        ) : (
          <div className="space-y-12">
            {Object.keys(groupedTerms).sort().map(letter => (
              <div key={letter} id={letter}>
                {/* Letter Header */}
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                    {letter}
                  </div>
                  <div className="flex-1 h-0.5 bg-gradient-to-r from-blue-200 to-transparent ml-4" />
                </div>

                {/* Terms */}
                <div className="grid gap-6">
                  {groupedTerms[letter].map((item, idx) => (
                    <div 
                      key={idx}
                      className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6 border-l-4 border-blue-500"
                    >
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
                        <h3 className="text-xl font-bold text-gray-900">{item.term}</h3>
                        <span className="inline-block mt-2 md:mt-0 text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-gray-700 leading-relaxed">{item.definition}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Our mortgage experts are here to help explain any terms and guide you through the process.
          </p>
          <button
            onClick={onContactClick}
            className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
          >
            Contact an Expert
          </button>
        </div>
      </div>
    </div>
  );
}