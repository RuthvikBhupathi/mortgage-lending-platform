import axios from 'axios';

export const getFREDRate = async (apiKey, seriesId = 'MORTGAGE30US') => {
  try {
    const response = await axios.get(
      `https://api.stlouisfed.org/fred/series/observations?series_id=${seriesId}&api_key=${apiKey}&file_type=json&sort_order=desc&limit=1`
    );

    if (response.data.observations && response.data.observations.length > 0) {
      const lastObservation = response.data.observations[0];
      
      return {
        rate: parseFloat(lastObservation.value),
        source: 'FRED',
        timestamp: new Date(lastObservation.date)
      };
    }

    throw new Error('No data found');
  } catch (error) {
    console.error('Error fetching FRED rate:', error);
    throw error;
  }
};