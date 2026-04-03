import pinoHttp from 'pino-http'
import { logger } from '@/config/logger'
import { formatLog } from '@/utilities/errorAndLogger/logFormatter';
import { Request, Response, NextFunction } from 'express';

export const httpLogger = pinoHttp({
  logger,

  customSuccessMessage: function (req: Request, res: Response) {
    return formatLog(req, res);
  },

  customErrorMessage: function (req: Request, res: Response, err) {
    return formatLog(req, res, err);
  },

  serializers: {
    req: () => undefined, // remove default logs
    res: () => undefined
  }
})

export const captureResponse = (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  const originalJson = res.json;

  res.json = function (body: any) {
    res.locals.response = body; // store response
    return originalJson.call(this, body);
  };

  next();
};
