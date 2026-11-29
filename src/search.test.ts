import { describe, it, expect } from 'vitest';
import { searchNotes, deleteNote, emptyStateMessage, renderNoteContent } from './search';
const notes = [
  { id: '1', title: 'React Hooks', content: 'useState and useEffect', tags: ['react'], createdAt: '2026-01-01', updatedAt: '2026-01-01' },
  { id: '2', title: 'CSS Grid', content: 'layout techniques', tags: ['css'], createdAt: '2026-01-02', updatedAt: '2026-01-02' },
  { id: '3', title: 'TypeScript', content: 'generics and types', tags: ['react','ts'], createdAt: '2026-01-03', updatedAt: '2026-01-03' },
];
describe('searchNotes', () => {
  it('filters by keyword case-insensitively', () => {
    expect(searchNotes(notes, 'react', null)).toHaveLength(1);
    expect(searchNotes(notes, 'REACT', null)).toHaveLength(1);
  });
  it('filters by tag', () => {
    expect(searchNotes(notes, '', 'css')).toHaveLength(1);
  });
  it('combines keyword and tag', () => {
    expect(searchNotes(notes, 'react', 'ts')).toHaveLength(1);
    expect(searchNotes(notes, 'css', 'react')).toHaveLength(0);
  });
  it('returns all when no filter', () => {
    expect(searchNotes(notes, '', null)).toHaveLength(3);
  });
});
describe('deleteNote', () => {
  it('removes the note with given id', () => {
    const result = deleteNote(notes, '2');
    expect(result).toHaveLength(2);
    expect(result.find(n => n.id === '2')).toBeUndefined();
  });
  it('keeps all when id not found', () => {
    expect(deleteNote(notes, '999')).toHaveLength(3);
  });
});
describe('emptyStateMessage', () => {
  it('shows combined message', () => {
    expect(emptyStateMessage('foo', 'bar')).toContain('từ khóa và nhãn');
  });
  it('shows keyword message', () => {
    expect(emptyStateMessage('foo', null)).toContain('từ khóa');
  });
  it('shows tag message', () => {
    expect(emptyStateMessage('', 'bar')).toContain('nhãn');
  });
  it('shows default message', () => {
    expect(emptyStateMessage('', null)).toContain('Chưa có ghi chú');
  });
});
describe('renderNoteContent', () => {
  it('escapes HTML', () => {
    expect(renderNoteContent('<script>alert(1)</script>')).not.toContain('<script>');
  });
});
