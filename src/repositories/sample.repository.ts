import sql from "mssql";
import { getDatabase } from "../config/database";

export class SampleRepository {
  async getDatabaseTime(): Promise<Date> {
    const db = await getDatabase();
    const result = await db.request().query("SELECT GETDATE() AS serverTime");
    return result.recordset[0].serverTime;
  }

  async getFirstUserTable(): Promise<{ schemaName: string; tableName: string } | null> {
    const db = await getDatabase();
    const result = await db.request().query(`
      SELECT * FROM VW_GETSERIAL
    `);

    if (!result.recordset.length) {
      return null;
    }

    return result.recordset[0];
  }

  async getTablePreview(
    schemaName: string,
    tableName: string,
    limit: number
  ): Promise<Record<string, unknown>[]> {
    const db = await getDatabase();

    const safeSchema = schemaName.replace(/]/g, "]]"
    );
    const safeTable = tableName.replace(/]/g, "]]"
    );

    const result = await db
      .request()
      .query(`SELECT TOP (${limit}) * FROM [${safeSchema}].[${safeTable}]`);

    return result.recordset;
  }

  async serialCodeExists(code: string): Promise<boolean> {
    const db = await getDatabase();
    const result = await db
      .request()
      .input("code", sql.NVarChar, code)
      .query(`
        SELECT CASE
          WHEN EXISTS (
            SELECT 1
            FROM sch_selectbi.VW_GETSERIAL
            WHERE sn = @code
          ) THEN 1
          ELSE 0
        END AS existsFlag
      `);

    return result.recordset[0]?.existsFlag === 1;
  }
}
