import { describe, it, expect } from 'vitest';
import { parseEnvelope, serializeEnvelope, loadNotes, saveNotes, isValidNote } from './storage';

describe('storage', () => {
  it('parses valid envelope', () => {
    const raw = JSON.stringify({ schemaVersion: 1, notes: [{ id: '1', title: 't', content: 'c', tags: ['a'], createdAt: '2026-01-01', updatedAt: '2026-01-01' }] });
    const notes = parseEnvelope(raw);
    expect(notes).toHaveLength(1);
    expect(notes[0].title).toBe('t');
  });
  it('returns empty for corrupt JSON', () => {
    expect(parseEnvelope('{bad json')).toEqual([]);
  });
  it('returns empty for wrong schema version', () => {
    const raw = JSON.stringify({ schemaVersion: 99, notes: [] });
    expect(parseEnvelope(raw)).toEqual([]);
  });
  it('filters invalid notes', () => {
    const raw = JSON.stringify({ schemaVersion: 1, notes: [{ id: '1' }, { id: '2', title: 't', content: 'c', tags: [], createdAt: 'x', updatedAt: 'y' }] });
    const notes = parseEnvelope(raw);
    expect(notes).toHaveLength(1);
    expect(notes[0].id).toBe('2');
  });
  it('round-trips serialize/parse', () => {
    const notes = [{ id: '1', title: 't', content: 'c', tags: ['a'], createdAt: '2026-01-01', updatedAt: '2026-01-01' }];
    const raw = serializeEnvelope(notes);
    expect(parseEnvelope(raw)).toEqual(notes);
  });
  it('saveNotes returns ok on success', () => {
    const storage = { getItem: () => null, setItem: () => {} } as unknown as Storage;
    const res = saveNotes(storage, []);
    expect(res.ok).toBe(true);
  });
  it('saveNotes returns error on failure', () => {
    const storage = { getItem: () => null, setItem: () => { throw new Error('quota'); } } as unknown as Storage;
    const res = saveNotes(storage, []);
    expect(res.ok).toBe(false);
    expect(res.error).toBe('quota');
  });
  it('loadNotes returns empty for null storage', () => {
    const storage = { getItem: () => null, setItem: () => {} } as unknown as Storage;
    expect(loadNotes(storage)).toEqual([]);
  });
});
