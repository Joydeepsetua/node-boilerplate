import { Router, Request, Response } from 'express';
import { testConnection } from '../../database/db.config';
import { successResponse } from '../../utils/response';
import logger from '../../utils/logger';

const router = Router();

// Basic route
router.get('/', (req: Request, res: Response) => {
  successResponse(res, 'Welcome to Zypido API v1', {
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Health check route with database status
router.get('/health', async (req: Request, res: Response) => {
  const dbConnected = await testConnection();
  logger.info('Health check route called');
  successResponse(res, 'Health check successful', {
    database: dbConnected ? 'connected' : 'disconnected',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Import and mount other v1 route modules here
// Example:
// import userRoutes from './users';
// router.use('/users', userRoutes);

export default router;

