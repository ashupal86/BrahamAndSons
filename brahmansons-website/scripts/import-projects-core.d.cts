export function validateProject(data: Record<string, unknown>, slug: string, files: Set<string>): string[];
export function upsertProject(seed: { projects: Array<Record<string, unknown>> }, project: Record<string, unknown>): { projects: Array<Record<string, unknown>> };
