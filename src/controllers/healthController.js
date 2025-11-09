import db from '../db/config.js';

export const healthCheck = async (req, res) => {
  try {
    // Check DB connection
    await db.authenticate();
    res.status(200).json({
      status: 'OK',
      message: 'Restaurant service is healthy ✅',
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    res.status(500).json({
      status: 'ERROR',
      message: 'Database connection failed ❌',
      error: err.message,
      timestamp: new Date().toISOString(),
    });
  }
};
