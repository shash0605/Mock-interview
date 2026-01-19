'use client';

import { useState } from 'react';
import { saveNote } from '@/lib/notes';

export default function NoteEditor() {
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    
    const formData = new FormData(event.currentTarget);
    const title = formData.get('title') as string;
    const content = formData.get('content') as string;
    const tags = (formData.get('tags') as string)?.split(',').map(t => t.trim()).filter(t => t);
    
    const savedNote = await saveNote({
  title: formData.get('title') as string,
  content: formData.get('content') as string,
  tags: (formData.get('tags') as string)?.split(',').map(t => t.trim()).filter(t => t)
});

    try {
      saveNote({ title, content, tags });
      setMessage('Note saved successfully!');
      event.currentTarget.reset();
      setTimeout(() => window.location.reload(), 1000); // Refresh to show new note
    } catch (error) {
      setMessage('Failed to save note');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mb-8 p-6 bg-white rounded-lg shadow">
      {/* ... rest of the form remains the same ... */}
      <button
        type="submit"
        disabled={isLoading}
        className="bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600 disabled:opacity-50"
      >
        {isLoading ? 'Saving...' : 'Save Note'}
      </button>
      {message && (
        <p className={`mt-2 text-sm ${
          message.includes('success') ? 'text-green-600' : 'text-red-600'
        }`}>
          {message}
        </p>
      )}
    </form>
  );
}