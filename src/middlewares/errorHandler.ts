import { Request, Response, NextFunction } from 'express';
import logger from '@utils/logger';

export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
    logger.error('Unhandled error', {
        error: err.message,
        stack: err.stack,
        path: req.path,
        method: req.method
    });

    res.status(500).json({
        success: false,
        message: 'An unexpected error occurred'
    });
};

export const notFoundHandler = (req: Request, res: Response) => {
    logger.warn('Route not found', { path: req.path, method: req.method });

    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
};
