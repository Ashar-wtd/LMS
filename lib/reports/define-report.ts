import type { ReportConfig, ReportDefinition } from "@/lib/reports/types";

/** Turns a typed report config into the common shape the report page works with. */
export function defineReport<Row>(config: ReportConfig<Row>): ReportDefinition {
  return {
    slug: config.slug,
    title: config.title,
    criteria: config.criteria,
    headers: config.columns.map((column) => column.header),
    async getRows(criteria) {
      const rows = await config.getRows(criteria);

      return rows.map((row) => ({
        key: config.getRowKey(row),
        cells: config.columns.map((column) => {
          const text = column.value(row);
          return { text, content: column.render?.(row) ?? text };
        }),
      }));
    },
  };
}
