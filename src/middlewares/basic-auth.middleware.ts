import { NextFunction, Request, Response } from "express";
import { env } from "../config/env";

function unauthorized(res: Response): void {
  res.setHeader("WWW-Authenticate", 'Basic realm="Swagger Protected Endpoint"');
  res.status(401).json({
    success: false,
    message: "Autenticacao obrigatoria"
  });
}

export function basicAuthMiddleware(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Basic ")) {
    unauthorized(res);
    return;
  }

  const base64Credentials = authHeader.slice("Basic ".length).trim();
  const decoded = Buffer.from(base64Credentials, "base64").toString("utf-8");
  const separatorIndex = decoded.indexOf(":");

  if (separatorIndex === -1) {
    unauthorized(res);
    return;
  }

  const username = decoded.slice(0, separatorIndex);
  const password = decoded.slice(separatorIndex + 1);

  const isValidUser = username === env.auth.swaggerUser;
  const isValidPassword = password === env.auth.swaggerPassword;

  if (!isValidUser || !isValidPassword) {
    unauthorized(res);
    return;
  }

  next();
}
