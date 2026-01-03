export default async function handler(req, res) {
    // Only allow POST requests for performances
    if (req.method !== 'POST') {
      return res.status(405).json({ error: 'Method Not Allowed' });
    }
    const { code, inputs } = req.body;
  
    try {
      // 1. Forward the request to your Hugging Face Space
      // We use the environment variables we'll set in the Vercel dashboard
      const response = await fetch(`${process.env.HF_SPACE_URL}/perform`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.HF_TOKEN}`,
        },
        body: JSON.stringify({ code, inputs }),
      });
  
      const data = await response.json();
  
      // 2. Return the engine's response back to the frontend
      return res.status(response.status).json(data);
    } catch (error) {
      console.error("Proxy Error:", error);
      return res.status(500).json({ 
        status: "error", 
        error: "The bridge to the Eras Engine collapsed." 
      });
    }
  }