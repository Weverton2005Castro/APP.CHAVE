import { NextFunction, Request, Response } from "express";
import { ApiResponse } from "../types/api-response";

export function notFoundMiddleware(_req: Request, res: Response, _next: NextFunction): void {
  const response: ApiResponse = {
    success: false,
    message: "Rota nao encontrada"
  };

  res.status(404).json(response);
}
