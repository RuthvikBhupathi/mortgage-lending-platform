// src/services/mortgageApi.js
import { fetchFredRate } from './providers/fredRateProvider';
import { fetchDemoRate } from './providers/demoRateProvider';

const RATE_PROVIDER = import.meta.env.VITE_RATE_PROVIDER || 'fred';

export async function getMortgageRate() {
  try {
    if (RATE_PROVIDER === 'fred') {
      console.log('Using FRED rate provider...');
      return await fetchFredRate();  // Changed from getFREDRate()
    } else {
      console.log('Using demo rate provider...');
      return await fetchDemoRate();
    }
  } catch (error) {
    console.error('Provider failed, falling back to demo rate');
    return await fetchDemoRate();
  }
}