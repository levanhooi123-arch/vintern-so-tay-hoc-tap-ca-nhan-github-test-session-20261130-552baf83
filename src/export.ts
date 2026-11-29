export interface Note { id: string; title: string; content: string; tags: string[]; createdAt: string; updatedAt: string; }
export interface NotesEnvelope { schemaVersion: number; notes: Note[]; }
export const SCHEMA_VERSION = 1;
export function exportToJson(notes: Note[]): string {
  const envelope: NotesEnvelope = { schemaVersion: SCHEMA_VERSION, notes };
  return JSON.stringify(envelope, null, 2);
}
export function downloadJson(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
export function validateExport(notes: Note[]): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  if (!Array.isArray(notes)) errors.push('notes must be an array');
  for (const n of notes) {
    if (!n.id) errors.push('note missing id');
    if (!n.title) errors.push('note missing title');
  }
  return { valid: errors.length === 0, errors };
}
export function parseImportedJson(raw: string): { notes: Note[]; errors: string[] } {
  const errors: string[] = [];
  let parsed: unknown;
  try { parsed = JSON.parse(raw); } catch { return { notes: [], errors: ['Invalid JSON'] }; }
  if (!parsed || typeof parsed !== 'object') return { notes: [], errors: ['Not an object'] };
  const env = parsed as Record<string, unknown>;
  if (env.schemaVersion !== SCHEMA_VERSION) errors.push('Unsupported schema version');
  if (!Array.isArray(env.notes)) return { notes: [], errors: ['notes must be an array'] };
  const valid: Note[] = [];
  for (const n of env.notes) {
    if (n && typeof n === 'object' && typeof (n as Note).id === 'string' && typeof (n as Note).title === 'string') {
      valid.push(n as Note);
    } else {
      errors.push('Invalid note entry skipped');
    }
  }
  return { notes: valid, errors };
}
