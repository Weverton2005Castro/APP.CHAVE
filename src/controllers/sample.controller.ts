import { Request, Response } from "express";
import { SampleService } from "../services/sample.service";
import { ApiResponse } from "../types/api-response";

const service = new SampleService();

export async function sampleController(_req: Request, res: Response): Promise<void> {
  const data = await service.getStatus();

  const response: ApiResponse<typeof data> = {
    success: true,
    message: "Status carregado com sucesso",
    data
  };

  res.status(200).json(response);
}

export async function sampleDataController(req: Request, res: Response): Promise<void> {
  const rawLimit = req.query.limit;
  const parsedLimit = typeof rawLimit === "string" ? Number(rawLimit) : 10;
  const limit = Number.isFinite(parsedLimit)
    ? Math.min(Math.max(Math.trunc(parsedLimit), 1), 100)
    : 10;

  const data = await service.getSampleData(limit);

  const response: ApiResponse<typeof data> = {
    success: true,
    message: "Select executado com sucesso",
    data
  };

  res.status(200).json(response);
}

export async function serialExistsController(req: Request, res: Response): Promise<void> {
  const code = typeof req.query.code === "string" ? req.query.code.trim() : "";

  if (!code) {
    res.status(400).json(false);
    return;
  }

  const exists = await service.serialCodeExists(code);
  res.status(200).json(exists);
}
