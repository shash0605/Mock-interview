import { Note } from '@/types/note';

// Get notes from localStorage
function getStorageNotes(): Note[] {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('brain-dump-notes');
    return saved ? JSON.parse(saved) : [];
  }
  return [];
}

// Save notes to localStorage
function saveToStorage(notes: Note[]) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('brain-dump-notes', JSON.stringify(notes));
  }
}

export function saveNote(note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>): Note {
  const notes = getStorageNotes();
  const newNote: Note = {
    ...note,
    id: Math.random().toString(36).substring(2, 9),
    createdAt: new Date(),
    updatedAt: new Date(),
    tags: note.tags || []
  };
  
  const updatedNotes = [...notes, newNote];
  saveToStorage(updatedNotes);
  return newNote;
}

export function getNotes(): Note[] {
  return getStorageNotes();
}

// Add this to the bottom of your lib/notes.ts file
export function formatDate(date: Date): string {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}