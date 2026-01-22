import express, { Request, Response } from 'express';
import { securityHeaders } from '../middlewares/security';
import { corsOptions } from '../middlewares/cors';
import cors from 'cors';
import { notFoundHandler, errorHandler } from '../middlewares/errorHandler';
import { successResponse } from '../utils/response';

// Import versioned routes
import v1Routes from './v1';

// Create Express app
const app = express();

// Security middleware
app.use(securityHeaders);
app.use(cors(corsOptions));

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root route
app.get('/', (req: Request, res: Response) => {
  successResponse(res, 'Welcome to Zypido API', {
    version: '1.0.0',
    apiVersions: ['v1'],
    documentation: '/api/v1',
    timestamp: new Date().toISOString()
  });
});

// API versioning routes
app.use('/api/v1', v1Routes);

// Default to v1 for backward compatibility (optional)
// app.use('/api', v1Routes);

// Error handling (must be last)
app.use(notFoundHandler);
app.use(errorHandler);

// Export the app
export default app;

