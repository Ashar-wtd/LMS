export type SearchParams = Record<string, string | string[] | undefined>;

/** A query parameter as a single string. Missing values become "". */
export function getParam(params: SearchParams, key: string): string {
  const value = params[key];
  return (Array.isArray(value) ? value[0] : value) ?? "";
}
