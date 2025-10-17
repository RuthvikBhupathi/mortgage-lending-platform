import { useState, useEffect } from 'react';
import { TrendingDown, TrendingUp, Calendar, AlertCircle } from 'lucide-react';
import { useMortgageRate } from '../hooks/useMortgageRate';
import { formatPercent } from '../utils/formatters';
import SITE from '../config/siteConfig';
import RateHistoryChart from '../components/RateHistoryChart';

export default function CurrentRates({ onBackClick, onCalculatorClick }) {
  const { rate, loading, error, lastUpdated } = useMortgageRate('fred', 60);
  const [trend, setTrend] = useState('stable');

  const loanTypes = [
    {
      id: 1,
      name: '30-Year Fixed',
      rate: rate,
      apr: rate ? rate + 0.125 : null,
      description: 'Most popular option with consistent payments over 30 years',
      pros: ['Lower monthly payments', 'Predictable budget', 'More buying power'],
      cons: ['Higher total interest', 'Slower equity build']
    },
    {
      id: 2,
      name: '20-Year Fixed',
      rate: rate ? rate - 0.25 : null,
      apr: rate ? rate - 0.125 : null,
      description: 'Balance between monthly payment and total interest paid',
      pros: ['Lower total interest', 'Build equity faster', 'Still manageable payments'],
      cons: ['Higher monthly payment than 30-year', 'Less common option']
    },
    {
      id: 3,
      name: '15-Year Fixed',
      rate: rate ? rate - 0.5 : null,
      apr: rate ? rate - 0.375 : null,
      description: 'Fastest equity building with lowest rates',
      pros: ['Lowest interest rate', 'Significant interest savings', 'Own home faster'],
      cons: ['Highest monthly payment', 'Less financial flexibility']
    },
    {
      id: 4,
      name: '5/1 ARM',
      rate: rate ? rate - 0.75 : null,
      apr: rate ? rate - 0.625 : null,
      description: 'Fixed for 5 years, then adjusts annually',
      pros: ['Lower initial rate', 'Good for short-term ownership', 'Lower payments initially'],
      cons: ['Rate uncertainty after 5 years', 'Payment could increase', 'Risk if rates rise']
    }
  ];

  const factors = [
    {
      title: 'Credit Score',
      description: 'Higher credit scores typically qualify for lower rates',
      impact: 'High'
    },
    {
      title: 'Down Payment',
      description: 'Larger down payments often result in better rates',
      impact: 'Medium'
    },
    {
      title: 'Loan Type',
      description: 'Different loan programs have different rate structures',
      impact: 'Medium'
    },
    {
      title: 'Property Type',
      description: 'Primary residence vs investment property affects rates',
      impact: 'Medium'
    },
    {
      title: 'Loan Amount',
      description: 'Jumbo loans may have different rates than conforming loans',
      impact: 'Low'
    },
    {
      title: 'Debt-to-Income',
      description: 'Lower DTI ratios can help secure better rates',
      impact: 'Low'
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Current Mortgage Rates</h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            Live mortgage rates updated from Federal Reserve data. Compare options and find the best rate for your situation.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Market Rate Highlight */}
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl shadow-xl p-8 mb-12 text-white">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <h2 className="text-2xl font-bold mb-2">Current Market Rate</h2>
              <p className="text-blue-100 mb-4">30-Year Fixed Rate Mortgage</p>
              {loading ? (
                <div className="text-4xl font-bold">Loading...</div>
              ) : error ? (
                <div className="text-4xl font-bold">Demo: 6.75%</div>
              ) : (
                <div className="text-6xl font-bold">{formatPercent(rate)}</div>
              )}
            </div>
            <div className="flex flex-col justify-center">
              {lastUpdated && (
                <div className="flex items-center space-x-2 text-blue-100">
                  <Calendar className="w-5 h-5" />
                  <span>Updated: {new Date(lastUpdated).toLocaleDateString()}</span>
                </div>
              )}
              <div className="mt-4">
                <span className="inline-flex items-center space-x-2 bg-white bg-opacity-20 px-4 py-2 rounded-full">
                  <TrendingDown className="w-5 h-5" />
                  <span>Rates Trending {trend}</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Rate Disclaimer */}
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-lg mb-12 flex items-start">
          <AlertCircle className="w-5 h-5 text-yellow-600 mr-3 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-yellow-800">
            <p className="font-semibold mb-1">Important Notice</p>
            <p>Rates shown are for informational purposes and represent national averages. Your actual rate may vary based on credit score, down payment, loan type, and other factors. Contact us for a personalized rate quote.</p>
          </div>
        </div>

        {/* Loan Types Grid */}
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Compare Loan Types</h2>
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {loanTypes.map((loan) => (
            <div key={loan.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">{loan.name}</h3>
                <div className="flex items-baseline space-x-4">
                  <div>
                    <span className="text-3xl font-bold">
                      {loading ? '...' : loan.rate ? formatPercent(loan.rate) : 'N/A'}
                    </span>
                    <span className="text-sm ml-2">Rate</span>
                  </div>
                  <div>
                    <span className="text-xl">
                      {loading ? '...' : loan.apr ? formatPercent(loan.apr) : 'N/A'}
                    </span>
                    <span className="text-sm ml-2">APR</span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <p className="text-gray-600 mb-6">{loan.description}</p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <h4 className="font-semibold text-green-600 mb-2">Pros</h4>
                    <ul className="space-y-1">
                      {loan.pros.map((pro, idx) => (
                        <li key={idx} className="text-sm text-gray-600 flex items-start">
                          <span className="text-green-500 mr-1">✓</span>
                          <span>{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-red-600 mb-2">Cons</h4>
                    <ul className="space-y-1">
                      {loan.cons.map((con, idx) => (
                        <li key={idx} className="text-sm text-gray-600 flex items-start">
                          <span className="text-red-500 mr-1">✗</span>
                          <span>{con}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <button
                  onClick={onCalculatorClick}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Calculate Payment
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Historical Rates Chart */}
        <div className="mb-16">
          <RateHistoryChart />
        </div>

        {/* Factors Affecting Rates */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Factors That Affect Your Rate</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {factors.map((factor, idx) => (
              <div key={idx} className="border-l-4 border-blue-500 pl-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-900">{factor.title}</h3>
                  <span className={`text-xs font-semibold px-2 py-1 rounded ${
                    factor.impact === 'High' ? 'bg-red-100 text-red-700' :
                    factor.impact === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {factor.impact} Impact
                  </span>
                </div>
                <p className="text-sm text-gray-600">{factor.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Rate Lock Information */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-blue-50 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">What is a Rate Lock?</h3>
            <p className="text-gray-700 mb-4">
              A rate lock guarantees your interest rate for a specific period (typically 30-60 days) while your loan is processed. This protects you from rate increases during the application process.
            </p>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span>Lock periods range from 15 to 60 days</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span>Longer locks may have slightly higher rates</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span>Rate locks typically free or minimal cost</span>
              </li>
            </ul>
          </div>

          <div className="bg-green-50 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">How to Get the Best Rate</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-green-600 font-bold mr-2">1.</span>
                <span><strong>Improve your credit score</strong> - Pay down debts and fix errors</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 font-bold mr-2">2.</span>
                <span><strong>Save for larger down payment</strong> - 20% or more is ideal</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 font-bold mr-2">3.</span>
                <span><strong>Shop around</strong> - Compare rates from multiple lenders</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 font-bold mr-2">4.</span>
                <span><strong>Consider points</strong> - Pay upfront to lower your rate</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 font-bold mr-2">5.</span>
                <span><strong>Time it right</strong> - Monitor rates and lock when favorable</span>
              </li>
            </ul>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Lock in Your Rate?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Get a personalized rate quote based on your unique financial situation. Our loan officers are ready to help you secure the best possible rate.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => window.open(SITE.applyUrl, '_blank')}
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Get Your Rate Quote
            </button>
            <button
              onClick={onCalculatorClick}
              className="bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-800 transition-colors border-2 border-white"
            >
              Calculate Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}