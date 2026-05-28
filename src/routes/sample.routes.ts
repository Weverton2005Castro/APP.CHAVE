import { Router } from "express";
import {
  sampleController,
  sampleDataController,
  serialExistsController
} from "../controllers/sample.controller";
import { basicAuthMiddleware } from "../middlewares/basic-auth.middleware";
import { asyncHandler } from "../utils/async-handler";

export const sampleRouter = Router();

sampleRouter.get("/sample", asyncHandler(sampleController));
sampleRouter.get("/sample/data", asyncHandler(sampleDataController));
sampleRouter.get("/serial/exists", basicAuthMiddleware, asyncHandler(serialExistsController));
