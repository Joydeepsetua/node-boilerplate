import { Request, Response, NextFunction } from 'express';
import { ValidationError } from 'sequelize';
import { errorResponse } from '../utils/response';

export interface AppError extends Error {
  statusCode?: number;
  isOperational?: boolean;
}

export const errorHandler = (
  err: AppError | ValidationError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Handle Sequelize validation errors
  if (err instanceof ValidationError) {
    return errorResponse(
      res,
      'Validation Error',
      err.errors.map(e => ({
        field: e.path,
        message: e.message,
      })),
      400
    );
  }

  const statusCode = (err as AppError).statusCode || 500;
  const message = err.message || 'Internal Server Error';
  const error = process.env.APP_ENV === 'development' ? err.stack : undefined;

  return errorResponse(res, message, error, statusCode);
};

export const notFoundHandler = (req: Request, res: Response) => {
  errorResponse(res, `Route ${req.originalUrl} not found`, undefined, 404);
};