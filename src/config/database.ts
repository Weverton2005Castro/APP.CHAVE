import sql from "mssql";
import { env } from "./env";

let pool: sql.ConnectionPool | null = null;

const options: sql.IOptions = {
  encrypt: env.db.encrypt,
  trustServerCertificate: env.db.trustServerCertificate
};

if (env.db.instanceName) {
  options.instanceName = env.db.instanceName;
}

const config: sql.config = {
  server: env.db.host,
  database: env.db.database,
  user: env.db.user,
  password: env.db.password,
  options,
  pool: {
    max: env.db.poolMax,
    min: env.db.poolMin,
    idleTimeoutMillis: env.db.poolIdleTimeoutMs
  }
};

if (!env.db.instanceName) {
  config.port = env.db.port;
}

export async function connectDatabase(): Promise<sql.ConnectionPool> {
  if (pool && pool.connected) {
    return pool;
  }

  pool = await new sql.ConnectionPool(config).connect();
  return pool;
}

export async function getDatabase(): Promise<sql.ConnectionPool> {
  return connectDatabase();
}

export async function closeDatabase(): Promise<void> {
  if (!pool) return;
  await pool.close();
  pool = null;
}
