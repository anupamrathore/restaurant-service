import express from 'express';
import routes from './routes/index.js';

const app = express();
app.use(express.json());

// Mount routes under /v1
app.use('/v1', routes);

export default app;
