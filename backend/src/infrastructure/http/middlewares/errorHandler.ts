import { Request, Response, NextFunction } from 'express';
import { BusinessError } from '../../../domain/errors/BusinessError';
import { logger } from '../../logging/logger';

export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof BusinessError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
  }

  logger.error(`[Error interno] ${err.message}`, { stack: err.stack, url: req.url, method: req.method });
  return res.status(500).json({
    success: false,
    message: 'Ocurrió un error inesperado en el servidor.',
  });
};
