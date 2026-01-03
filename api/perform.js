export default async function handler(req, res) {
  // 1. Security Check: Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  // 2. Extract code and inputs from the frontend request
  const { code, inputs } = req.body;

  try {
    // 3. Construct the target URL using your Vercel Environment Variables
    // The endpoint matches the one verified in your test script
    const targetUrl = `${process.env.HF_SPACE_URL}/perform`;

    // 4. Forward the request with the Secret Password (Token)
    const response = await fetch(targetUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // This is where we use the secret you added to Vercel
        'Authorization': `Bearer ${process.env.HF_TOKEN}`,
      },
      body: JSON.stringify({ 
        code, 
        inputs,
        password: process.env.HF_TOKEN 
      }),
    });

    const data = await response.json();

    // 5. Return the result (or the engine's error) back to the ErasLang Compiler
    return res.status(response.status).json(data);

  } catch (error) {
    console.error("Vercel Proxy Error:", error);
    return res.status(500).json({ 
      status: "bridge_error", 
      error: "The bridge to the Eras Engine collapsed. Check Vercel logs." 
    });
  }
}