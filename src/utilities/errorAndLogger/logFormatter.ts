import { Request, Response } from "express";
import { IncomingMessage } from "http";

type PinoRequest = IncomingMessage & Request;

export const formatLog = (req: PinoRequest, res: Response, err?: Error) => {
  return `
-------------------------------------------------------------------
URL: ${req.url}
Method: ${req.method}
Params: ${JSON.stringify(req.params)}
Query: ${JSON.stringify(req.query)}
Body: ${JSON.stringify(req.body)}

Status: ${res.statusCode}
Response: ${JSON.stringify(res.locals?.response || {})}

Error: ${err?.message || "None"}
-------------------------------------------------------------------
`;
};