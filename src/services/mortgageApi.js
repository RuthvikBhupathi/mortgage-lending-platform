import { getFREDRate } from './providers/fredRateProvider.js';
import { getDemoRate } from './providers/demoRateProvider.js';

export const getMortgageRate = async (provider = 'fred') => {
  const apiKey = import.meta.env.VITE_FRED_API_KEY;
  const seriesId = import.meta.env.VITE_FRED_SERIES_ID || 'MORTGAGE30US';

  try {
    if (provider === 'fred' && apiKey && apiKey !== 'your_fred_key_here') {
      return await getFREDRate(apiKey, seriesId);
    } else {
      console.log('Using demo rate (FRED key not configured)');
      return await getDemoRate();
    }
  } catch (error) {
    console.warn('Provider failed, falling back to demo rate');
    return await getDemoRate();
  }
};