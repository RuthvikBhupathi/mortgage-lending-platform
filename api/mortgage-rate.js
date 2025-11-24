// api/mortgage-rate.js
// Vercel Serverless Function to proxy FRED API requests and handle CORS

export default async function handler(req, res) {
  // Enable CORS for all origins (you can restrict this to your domain if needed)
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  
  // Get API key from environment variables (Vercel strips the VITE_ prefix in functions)
  const FRED_API_KEY = process.env.VITE_FRED_API_KEY;
  
  if (!FRED_API_KEY) {
    console.log('No FRED API key found, returning demo rate');
    return res.status(200).json({
      rate: 6.75,
      source: 'demo',
      message: 'No API key configured, using demo rate',
      timestamp: new Date().toISOString()
    });
  }

  try {
    // Construct FRED API URL
    const fredUrl = `https://api.stlouisfed.org/fred/series/observations?series_id=MORTGAGE30US&api_key=${FRED_API_KEY}&file_type=json&sort_order=desc&limit=1`;
    
    console.log('Fetching from FRED API...');
    
    // Fetch from FRED API
    const response = await fetch(fredUrl);
    
    if (!response.ok) {
      throw new Error(`FRED API returned ${response.status}`);
    }
    
    const data = await response.json();
    
    // Check if we have valid data
    if (data.observations && data.observations.length > 0) {
      const rate = parseFloat(data.observations[0].value);
      
      console.log(`Successfully fetched rate: ${rate}%`);
      
      return res.status(200).json({
        rate: rate,
        source: 'fred',
        date: data.observations[0].date,
        timestamp: new Date().toISOString(),
        success: true
      });
    } else {
      console.log('No observations found in FRED response');
      return res.status(200).json({
        rate: 6.75,
        source: 'demo',
        message: 'No data available from FRED',
        timestamp: new Date().toISOString()
      });
    }
  } catch (error) {
    console.error('FRED API Error:', error.message);
    
    // Return demo rate on error
    return res.status(200).json({
      rate: 6.75,
      source: 'demo',
      message: 'Error fetching from FRED, using demo rate',
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
}