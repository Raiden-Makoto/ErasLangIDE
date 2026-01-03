export default function handler(req, res) {
    res.status(200).json({
      message: "The Vercel Stage is live.",
      timestamp: new Date().toISOString(),
      env_check: process.env.HF_SPACE_URL ? "Configured" : "Missing URL"
    });
  }