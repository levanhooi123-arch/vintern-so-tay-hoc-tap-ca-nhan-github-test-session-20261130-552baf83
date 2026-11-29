export interface Note { id: string; title: string; content: string; tags: string[]; createdAt: string; updatedAt: string; }
export function searchNotes(notes: Note[], keyword: string, tag: string | null): Note[] {
  const q = keyword.trim().toLowerCase();
  return notes.filter(n => {
    const matchesKeyword = q === '' || n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q);
    const matchesTag = tag === null || n.tags.includes(tag);
    return matchesKeyword && matchesTag;
  });
}
export function deleteNote(notes: Note[], id: string): Note[] {
  return notes.filter(n => n.id !== id);
}
export function confirmDelete(note: Note): string {
  return 'Bạn có chắc muốn xóa ghi chú "' + note.title + '"? Thao tác này không thể hoàn tác.';
}
export function emptyStateMessage(keyword: string, tag: string | null): string {
  if (keyword.trim() && tag) return 'Không tìm thấy ghi chú phù hợp với từ khóa và nhãn đã chọn.';
  if (keyword.trim()) return 'Không tìm thấy ghi chú phù hợp với từ khóa. Hãy thử từ khóa khác.';
  if (tag) return 'Chưa có ghi chú nào với nhãn này.';
  return 'Chưa có ghi chú nào. Hãy tạo ghi chú đầu tiên của bạn.';
}
export function renderNoteContent(content: string): string {
  // Always render as plain text, never as HTML, to prevent XSS.
  return content.replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
