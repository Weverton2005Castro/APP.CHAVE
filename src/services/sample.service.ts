import { SampleRepository } from "../repositories/sample.repository";

export class SampleService {
  constructor(private readonly sampleRepository = new SampleRepository()) {}

  async getStatus() {
    const serverTime = await this.sampleRepository.getDatabaseTime();

    return {
      service: "ok",
      database: "ok",
      serverTime
    };
  }

  async getSampleData(limit: number) {
    const table = await this.sampleRepository.getFirstUserTable();

    if (!table) {
      return {
        table: null,
        total: 0,
        rows: []
      };
    }

    const rows = await this.sampleRepository.getTablePreview(
      table.schemaName,
      table.tableName,
      limit
    );

    return {
      table: `${table.schemaName}.${table.tableName}`,
      total: rows.length,
      rows
    };
  }

  async serialCodeExists(code: string): Promise<boolean> {
    return this.sampleRepository.serialCodeExists(code);
  }
}
