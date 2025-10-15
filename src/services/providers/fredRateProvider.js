// src/services/providers/fredRateProvider.js
import axios from 'axios';

const FRED_API_KEY = import.meta.env.VITE_FRED_API_KEY;
const FRED_SERIES_ID = import.meta.env.VITE_FRED_SERIES_ID || 'MORTGAGE30US';

// Use proxy in development, direct URL in production
const isDevelopment = import.meta.env.DEV;
const FRED_API_URL = isDevelopment 
  ? '/api/fred/fred/series/observations'  // Proxy route
  : 'https://api.stlouisfed.org/fred/series/observations'; // Direct for production

export async function fetchFredRate() {
  console.log('🔍 Fetching FRED rate...');
  console.log('Environment:', isDevelopment ? 'Development (using proxy)' : 'Production (direct)');
  console.log('API URL:', FRED_API_URL);
  
  if (!FRED_API_KEY) {
    console.error('❌ No FRED API key found in environment variables');
    throw new Error('FRED API key not configured');
  }

  try {
    const params = {
      series_id: FRED_SERIES_ID,
      api_key: FRED_API_KEY,
      file_type: 'json',
      sort_order: 'desc',
      limit: 1
    };

    console.log('📡 Making request with params:', { 
      ...params, 
      api_key: '***' + FRED_API_KEY.slice(-4) 
    });

    const response = await axios.get(FRED_API_URL, { 
      params,
      timeout: 10000
    });

    console.log('✅ Response received:', response.data);

    if (!response.data?.observations?.length) {
      throw new Error('No rate data in response');
    }

    const latestObservation = response.data.observations[0];
    const rate = parseFloat(latestObservation.value);

    console.log('✅ Successfully parsed rate:', {
      rate,
      date: latestObservation.date,
      source: 'FRED API'
    });

    return {
      rate,
      source: 'fred',
      timestamp: new Date()
    };

  } catch (error) {
    console.error('❌ FRED API Error:', {
      message: error.message,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      code: error.code
    });
    throw error;
  }
}