import { Note } from '@/types/note';
import { formatDate } from '@/lib/notes';

export default function NoteCard({ note }: { note: Note }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow">
      <h3 className="font-semibold text-lg mb-2">{note.title}</h3>
      <p className="text-gray-600 mb-4 whitespace-pre-line">{note.content}</p>
      <div className="flex justify-between items-center">
        {note.tags && note.tags.length > 0 && (
          <div className="flex gap-2">
            {note.tags.map((tag) => (
              <span 
                key={tag} 
                className="text-xs bg-pink-100 text-pink-800 px-2 py-1 rounded"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        <span className="text-xs text-gray-500">
          {formatDate(note.updatedAt)}
        </span>
      </div>
    </div>
  );
}