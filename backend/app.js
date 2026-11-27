import express from 'express';
import cors from 'cors';
import { optionalAuth } from './lib/auth.js';
import products from './routes/products.js';
import promo from './routes/promo.js';
import orders from './routes/orders.js';
import auth from './routes/auth.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use(optionalAuth);

const api = express.Router();
api.get('/health', (_req, res) => res.json({ ok: true, app: 'POSify Burger API' }));
api.use('/products', products);
api.use('/promo', promo);
api.use('/orders', orders);
api.use('/auth', auth);
api.use((_req, res) => res.status(404).json({ error: 'Not found' }));

// works locally (/api) and on Netlify Functions
app.use('/api', api);
app.use('/.netlify/functions/api', api);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: err.message || 'Server error' });
});

export default app;
