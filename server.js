import express from 'express';
import db from './src/db/config.js';
import router from './src/routes/index.js';
import Restaurant from './src/models/restaurant.js';
import MenuItem from './src/models/menuItem.js';

const app = express();
app.use(express.json());

// Routes
app.use('/v1', router);

// Sync DB and start server
const startServer = async () => {
  try {
    await db.authenticate();
    console.log('Database connected!');

    // Sync models
    await db.sync({ force: true }); // force: true will recreate tables
    console.log('Database synced!');

    app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
  }
};

startServer();
