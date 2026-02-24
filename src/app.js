import express from 'express';
import cookieParser from 'cookie-parser';

export const app = express();

app.use(express.json());
app.use(cookieParser());

/**
 * - Routes (import)required
 */

import { router as authRouter } from './routes/auth.routes.js';
import { router as accountRouter } from './routes/account.routes.js';
import { router as transactionRouter } from './routes/transaction.routes.js';

/**
 * - Use Routes
 */

app.get('/', (req, res) => {
  res.send('Ledger Service is up and running');
});

app.use('/api/auth', authRouter);
app.use('/api/accounts', accountRouter);
app.use('/api/transactions', transactionRouter);
