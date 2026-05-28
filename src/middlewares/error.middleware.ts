import { NextFunction, Request, Response } from "express";
import { ApiResponse } from "../types/api-response";

export function errorMiddleware(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  const message = error instanceof Error ? error.message : "Erro interno inesperado";

  const response: ApiResponse = {
    success: false,
    message
  };

  res.status(500).json(response);
}
