export interface Note { id: string; title: string; content: string; tags: string[]; createdAt: string; updatedAt: string; }
export interface NotesEnvelope { schemaVersion: number; notes: Note[]; }
export const SCHEMA_VERSION = 1;
export function isValidNote(value: unknown): value is Note {
  if (!value || typeof value !== 'object') return false;
  const n = value as Record<string, unknown>;
  return typeof n.id === 'string' && n.id.length > 0
    && typeof n.title === 'string'
    && typeof n.content === 'string'
    && Array.isArray(n.tags) && n.tags.every(t => typeof t === 'string')
    && typeof n.createdAt === 'string'
    && typeof n.updatedAt === 'string';
}
export function parseEnvelope(raw: string | null): Note[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return [];
    const env = parsed as Record<string, unknown>;
    if (env.schemaVersion !== SCHEMA_VERSION) return [];
    if (!Array.isArray(env.notes)) return [];
    return env.notes.filter(isValidNote);
  } catch {
    return [];
  }
}
export function serializeEnvelope(notes: Note[]): string {
  const env: NotesEnvelope = { schemaVersion: SCHEMA_VERSION, notes };
  return JSON.stringify(env);
}
export function loadNotes(storage: Storage): Note[] {
  try {
    return parseEnvelope(storage.getItem('notes'));
  } catch {
    return [];
  }
}
export function saveNotes(storage: Storage, notes: Note[]): { ok: boolean; error?: string } {
  try {
    storage.setItem('notes', serializeEnvelope(notes));
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'storage write failed' };
  }
}
export function exportNotes(notes: Note[]): string {
  return serializeEnvelope(notes);
}
