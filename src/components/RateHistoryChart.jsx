import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import axios from 'axios';

function RateHistoryChart() {
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [timeRange, setTimeRange] = useState('5Y');

  useEffect(() => {
    fetchHistoricalData();
  }, [timeRange]);

  const calculateStartDate = (range) => {
    const today = new Date();
    switch(range) {
      case '1Y':
        today.setFullYear(today.getFullYear() - 1);
        break;
      case '5Y':
        today.setFullYear(today.getFullYear() - 5);
        break;
      case '10Y':
        today.setFullYear(today.getFullYear() - 10);
        break;
      case 'MAX':
        return '2016-01-01'; // 9 years of data
      default:
        today.setFullYear(today.getFullYear() - 5);
    }
    return today.toISOString().split('T')[0];
  };

  const fetchHistoricalData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const startDate = calculateStartDate(timeRange);
      const endDate = new Date().toISOString().split('T')[0];
      
      // Use CORS proxy for development
      const apiUrl = 'https://api.stlouisfed.org/fred/series/observations';
      const params = new URLSearchParams({
        series_id: 'MORTGAGE30US',
        api_key: import.meta.env.VITE_FRED_API_KEY,
        file_type: 'json',
        observation_start: startDate,
        observation_end: endDate,
        sort_order: 'asc'
      });

      // Try direct request first (works in production)
      let response;
      try {
        response = await axios.get(`${apiUrl}?${params.toString()}`);
      } catch (corsError) {
        // Fallback to CORS proxy if direct request fails
        console.log('Using CORS proxy for development...');
        const proxyUrl = 'https://corsproxy.io/?';
        response = await axios.get(`${proxyUrl}${encodeURIComponent(`${apiUrl}?${params.toString()}`)}`);
      }

      const formattedData = response.data.observations
        .filter(obs => obs.value !== '.')
        .map(obs => ({
          date: obs.date,
          rate: parseFloat(obs.value)
        }));

      setChartData(formattedData);
    } catch (err) {
      console.error('Error fetching historical data:', err);
      setError('Unable to load live data. Showing sample historical rates.');
      setChartData(generateDemoData());
    } finally {
      setLoading(false);
    }
  };

  const generateDemoData = () => {
    const data = [];
    const years = timeRange === '1Y' ? 1 : timeRange === '5Y' ? 5 : timeRange === '10Y' ? 10 : 9;
    const startYear = new Date().getFullYear() - years;
    
    // Generate realistic-looking historical data
    const baseRate = 6.5;
    for (let year = startYear; year <= 2025; year++) {
      for (let month = 0; month < 12; month++) {
        const date = new Date(year, month, 1);
        if (date > new Date()) break;
        
        // Create more realistic rate progression
        const yearProgress = (year - startYear) / years;
        const seasonalVariation = Math.sin(month / 2) * 0.3;
        const trendVariation = Math.sin(yearProgress * Math.PI) * 2;
        const randomVariation = (Math.random() - 0.5) * 0.2;
        
        const rate = Math.max(2.5, Math.min(8, 
          baseRate + trendVariation + seasonalVariation + randomVariation
        ));
        
        data.push({
          date: date.toISOString().split('T')[0],
          rate: parseFloat(rate.toFixed(2))
        });
      }
    }
    return data;
  };

  const formatXAxis = (dateStr) => {
    const date = new Date(dateStr);
    if (timeRange === '1Y') {
      return date.toLocaleDateString('en-US', { month: 'short' });
    }
    return date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const date = new Date(payload[0].payload.date);
      return (
        <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3">
          <p className="text-sm font-semibold text-gray-800">
            {date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </p>
          <p className="text-lg text-blue-600 font-bold">
            {payload[0].value.toFixed(2)}%
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Historical Mortgage Rates
        </h2>
        <p className="text-gray-600 mb-6">
          30-Year Fixed Rate Mortgage Average in the United States
        </p>
        
        {/* Time Range Buttons */}
        <div className="flex flex-wrap gap-2">
          {['1Y', '5Y', '10Y', 'MAX'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                timeRange === range
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {range === 'MAX' ? 'All Time' : range}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <>
          {error && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4 flex items-start">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-yellow-800 font-medium">{error}</p>
              </div>
            </div>
          )}
          
          <div className="bg-gray-50 rounded-lg p-4">
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={chartData}>
                <defs>
                  <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="date"
                  tickFormatter={formatXAxis}
                  stroke="#6b7280"
                  style={{ fontSize: '12px' }}
                  minTickGap={50}
                />
                <YAxis 
                  domain={['dataMin - 0.5', 'dataMax + 0.5']}
                  tickFormatter={(value) => `${value.toFixed(1)}%`}
                  stroke="#6b7280"
                  style={{ fontSize: '12px' }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line 
                  type="monotone" 
                  dataKey="rate" 
                  stroke="#2563eb" 
                  strokeWidth={2.5}
                  dot={false}
                  fill="url(#colorRate)"
                  name="30-Year Fixed Rate"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          
          <div className="mt-4 text-xs text-gray-500">
            <p><strong>Source:</strong> Federal Reserve Economic Data (FRED) - Freddie Mac Primary Mortgage Market Survey®</p>
            <p className="mt-1">Data updated weekly. Rates shown are national averages and may vary by location and lender.</p>
          </div>
        </>
      )}
    </div>
  );
}

export default RateHistoryChart;