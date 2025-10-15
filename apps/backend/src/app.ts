import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import { sanitizeMiddleware } from './middleware/sanitize';
import { errorHandler } from './middleware/error';
import routes from './routes';
import { apiLimiter } from './config/rateLimit';

export function createServer(): import('express').Express {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: true, credentials: true }));
  app.use(morgan('dev'));
  app.use(express.json());
  app.use(sanitizeMiddleware);

  // global rate limit
  app.use(apiLimiter);

  app.use('/api/v1', routes);

  app.use(errorHandler);

  return app;
}

export default createServer;
