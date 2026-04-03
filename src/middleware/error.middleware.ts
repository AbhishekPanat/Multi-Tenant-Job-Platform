import { NextFunction, Request, Response } from 'express'
import { logger } from '@/config/logger'
import { AppError } from '@/utilities/errorAndLogger/errorMessage';

export const errorHandler = (
  err: Error & { status?: number },
  req: Request,
  res: Response,
  next: NextFunction
) => {
  logger.error({
    message: err.message,
    stack: err.stack,
    path: req.url,
    method: req.method
  })

  if (err instanceof AppError) {
    return res.status(err.status).json({
      success: false,
      message: err.message
    });
  }

  if (err instanceof Error) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }

  return res.status(500).json({
    success: false,
    message: "Unknown error"
  });
}
