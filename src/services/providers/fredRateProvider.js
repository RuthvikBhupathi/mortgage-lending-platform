// src/services/providers/fredRateProvider.js
import axios from 'axios';

export async function fetchFredRate() {
  try {
    console.log('Fetching mortgage rate from API endpoint...');
    
    // Use the Vercel serverless function endpoint
    // In production, this will be your domain
    // In development, this will be localhost
    const apiUrl = '/api/mortgage-rate';
    
    const response = await axios.get(apiUrl);
    
    if (response.data && response.data.rate) {
      console.log('Mortgage rate fetched successfully:', {
        rate: response.data.rate,
        source: response.data.source,
        date: response.data.date
      });
      
      return {
        rate: response.data.rate,
        source: response.data.source || 'fred',
        timestamp: new Date(response.data.timestamp || new Date())
      };
    }
    
    throw new Error('Invalid response from API');
  } catch (error) {
    console.error('Error fetching mortgage rate:', error);
    
    // If the API call fails, throw the error to trigger fallback
    throw error;
  }
}

export default fetchFredRate;