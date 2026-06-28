// api/prices.js
export default async function handler(req, res) {
  // Enable CORS for the response
  res.setHeader('Access-Control-Allow-Origin', '*');
  
  try {
    // Free Commodities API (demo key – rate‑limited but works for demo)
    const url = `https://api.commodities-api.com/v1/api/commodities?access_key=demo&base=USD&symbols=CORN,WHEAT,SUGAR,COTTON`;
    
    const response = await fetch(url);
    const data = await response.json();

    if (data && data.data && data.data.rates) {
      const rates = data.data.rates;
      const usdToInr = 85; // approximate conversion (you can fetch live INR/USD if needed)

      const prices = {
        Wheat: Math.round((rates.WHEAT || 250) * usdToInr),
        Corn: Math.round((rates.CORN || 200) * usdToInr),
        Sugarcane: Math.round((rates.SUGAR || 35) * usdToInr),
        Cotton: Math.round((rates.COTTON || 65) * usdToInr),
      };

      return res.status(200).json({ success: true, prices });
    } else {
      throw new Error('Invalid API response');
    }
  } catch (error) {
    console.error('API Error:', error);
    // Fallback: return simulated prices with realistic randomness
    const fallbackPrices = {
      Wheat: 25 + Math.round((Math.random() * 6 - 3)),
      Corn: 20 + Math.round((Math.random() * 6 - 3)),
      Sugarcane: 4 + Math.round((Math.random() * 2 - 1) * 10) / 10,
      Cotton: 60 + Math.round((Math.random() * 8 - 4)),
    };
    return res.status(200).json({
      success: false,
      message: 'Live API unavailable, using simulated prices.',
      prices: fallbackPrices,
    });
  }
}