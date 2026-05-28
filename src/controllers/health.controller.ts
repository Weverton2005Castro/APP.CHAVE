import { Request, Response } from "express";
import { ApiResponse } from "../types/api-response";

export function healthController(_req: Request, res: Response): void {
  const response: ApiResponse = {
    success: true,
    message: "API online"
  };

  res.status(200).json(response);
}
