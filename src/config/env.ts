import dotenv from "dotenv";

dotenv.config();

function required(key: string): string {
  const value = process.env[key]?.trim();
  if (!value) {
    throw new Error(`Variavel de ambiente obrigatoria ausente: ${key}`);
  }
  return value;
}

function optional(value: string | undefined): string | undefined {
  const normalized = value?.trim();
  return normalized ? normalized : undefined;
}

function toNumber(value: string | undefined, fallback: number): number {
  if (!value) return fallback;
  const parsed = Number(value.trim());
  return Number.isNaN(parsed) ? fallback : parsed;
}

function toBoolean(value: string | undefined, fallback: boolean): boolean {
  if (!value) return fallback;
  return value.trim().toLowerCase() === "true";
}

export const env = {
  port: toNumber(process.env.PORT, 3000),
  nodeEnv: process.env.NODE_ENV ?? "development",
  auth: {
    swaggerUser: process.env.SWAGGER_USER?.trim() || "admin",
    swaggerPassword: process.env.SWAGGER_PASSWORD?.trim() || "admin123"
  },
  db: {
    host: required("DB_HOST"),
    instanceName: optional(process.env.DB_INSTANCE),
    port: toNumber(process.env.DB_PORT, 1433),
    database: required("DB_NAME"),
    user: required("DB_USER"),
    password: required("DB_PASSWORD"),
    encrypt: toBoolean(process.env.DB_ENCRYPT, true),
    trustServerCertificate: toBoolean(process.env.DB_TRUST_SERVER_CERTIFICATE, false),
    poolMax: toNumber(process.env.DB_POOL_MAX, 10),
    poolMin: toNumber(process.env.DB_POOL_MIN, 0),
    poolIdleTimeoutMs: toNumber(process.env.DB_POOL_IDLE_TIMEOUT_MS, 30000)
  }
};
