import { Request } from "express";

declare module "pino-http" {
  interface PinoHttpRequest extends Request {}
}