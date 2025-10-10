import { useState, useEffect } from 'react';
import { useMortgageRate } from '../hooks/useMortgageRate';
import { calculateMonthlyPayment, calculateTotalInterest, calculateTotalPayment } from '../utils/calc';
import { formatCurrency, formatCurrencyDetailed } from '../utils/formatters';
import { SITE } from '../config/siteConfig';

export default function Calculator({ onBackClick }) {
  const { rate: marketRate, loading: rateLoading } = useMortgageRate('fred', 60);
  
  const [calculatorData, setCalculatorData] = useState({
    loanAmount: 300000,
    downPayment: 60000,
    interestRate: 6.5,
    loanTerm: 30
  });

  // Update interest rate when market rate loads
  useEffect(() => {
    if (marketRate && !rateLoading) {
      setCalculatorData(prev => ({ ...prev, interestRate: marketRate }));
    }
  }, [marketRate, rateLoading]);

  const handleCalculatorChange = (field, value) => {
    setCalculatorData(prev => ({
      ...prev,
      [field]: parseFloat(value)
    }));
  };

  const principal = calculatorData.loanAmount - calculatorData.downPayment;
  const monthlyPayment = calculateMonthlyPayment(
    principal,
    calculatorData.interestRate,
    calculatorData.loanTerm
  );
  const totalInterest = calculateTotalInterest(
    monthlyPayment,
    calculatorData.loanTerm,
    principal
  );
  const totalPayment = calculateTotalPayment(monthlyPayment, calculatorData.loanTerm);

  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Mortgage Calculator</h1>
            <p className="text-gray-600">
              Calculate your monthly payment with live interest rates
              {marketRate && !rateLoading && (
                <span className="ml-2 text-blue-600 font-semibold">
                  (Current market rate: {marketRate.toFixed(2)}%)
                </span>
              )}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Inputs */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Home Price: {formatCurrency(calculatorData.loanAmount)}
                </label>
                <input
                  type="range"
                  min="50000"
                  max="1000000"
                  step="10000"
                  value={calculatorData.loanAmount}
                  onChange={(e) => handleCalculatorChange('loanAmount', e.target.value)}
                  className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer"
                />
                <div className="text-xs text-gray-500 mt-2">$50K - $1M</div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Down Payment: {formatCurrency(calculatorData.downPayment)}
                </label>
                <input
                  type="range"
                  min="0"
                  max={calculatorData.loanAmount * 0.5}
                  step="5000"
                  value={calculatorData.downPayment}
                  onChange={(e) => handleCalculatorChange('downPayment', e.target.value)}
                  className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer"
                />
                <div className="text-xs text-gray-500 mt-2">
                  Down payment percentage: {((calculatorData.downPayment / calculatorData.loanAmount) * 100).toFixed(1)}%
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Interest Rate: {calculatorData.interestRate.toFixed(2)}%
                </label>
                <input
                  type="range"
                  min="2"
                  max="12"
                  step="0.1"
                  value={calculatorData.interestRate}
                  onChange={(e) => handleCalculatorChange('interestRate', e.target.value)}
                  className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer"
                />
                <div className="text-xs text-gray-500 mt-2">
                  {marketRate && !rateLoading ? (
                    <span>Current market rate: {marketRate.toFixed(2)}%</span>
                  ) : (
                    <span>Loading market rate...</span>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Loan Term: {calculatorData.loanTerm} years
                </label>
                <div className="flex gap-3">
                  {[15, 20, 30].map(term => (
                    <button
                      key={term}
                      onClick={() => handleCalculatorChange('loanTerm', term)}
                      className={`flex-1 py-2 rounded-lg font-semibold transition ${
                        calculatorData.loanTerm === term
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                      }`}
                    >
                      {term}yr
                    </button>
                  ))}
                </div>
              </div>

              <button 
                onClick={onBackClick}
                className="w-full bg-gray-600 text-white py-3 rounded-lg font-semibold hover:bg-gray-700 transition mt-8"
              >
                Back to Home
              </button>
            </div>

            {/* Results */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-xl p-8">
                <p className="text-sm opacity-90 mb-2">Monthly Payment</p>
                <h2 className="text-5xl font-bold">{formatCurrencyDetailed(monthlyPayment)}</h2>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-6">
                  <p className="text-gray-600 text-sm mb-2">Principal</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatCurrency(principal)}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <p className="text-gray-600 text-sm mb-2">Loan Term</p>
                  <p className="text-2xl font-bold text-gray-900">{calculatorData.loanTerm} years</p>
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-6 border-l-4 border-blue-600">
                <p className="text-gray-700 text-sm mb-1">Total Interest Paid</p>
                <p className="text-3xl font-bold text-blue-600">{formatCurrency(totalInterest)}</p>
              </div>

              <div className="bg-green-50 rounded-lg p-6 border-l-4 border-green-600">
                <p className="text-gray-700 text-sm mb-1">Total Amount Paid</p>
                <p className="text-3xl font-bold text-green-600">{formatCurrency(totalPayment)}</p>
              </div>

              <a 
                href={SITE.formUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition text-center block"
              >
                Get Quote Based on These Numbers
              </a>

              <p className="text-xs text-gray-500 text-center">{SITE.disclaimers.rates}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}