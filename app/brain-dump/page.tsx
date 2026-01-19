'use client';

import { useState } from 'react';
import { FiEdit2, FiTrash2, FiX, FiCheck, FiPlus } from 'react-icons/fi';

export default function BrainDumpPage() {
  const [notes, setNotes] = useState(() => {
    if (typeof window !== 'undefined') {
      return JSON.parse(localStorage.getItem('brain-dump-notes') || '[]');
    }
    return [];
  });
  const [editMode, setEditMode] = useState(false);
  const [selectedToDelete, setSelectedToDelete] = useState<string[]>([]);

  const handleDelete = () => {
    const updatedNotes = notes.filter((note: any) => !selectedToDelete.includes(note.id));
    setNotes(updatedNotes);
    localStorage.setItem('brain-dump-notes', JSON.stringify(updatedNotes));
    setSelectedToDelete([]);
    setEditMode(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#833ab4]/10 via-[#fd1d1d]/10 to-[#fcb045]/10 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045]">
              BrainDump
            </h1>
            <p className="text-[#833ab4]/80 mt-1">Your personal knowledge vault</p>
          </div>
          
          {notes.length > 0 && (
            <button
              onClick={() => setEditMode(!editMode)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl transition-all ${
                editMode 
                  ? 'bg-[#fd1d1d]/10 text-[#fd1d1d] border border-[#fd1d1d]/20 hover:bg-[#fd1d1d]/20' 
                  : 'bg-gradient-to-r from-[#833ab4]/10 to-[#fcb045]/10 text-[#833ab4] hover:shadow-md border border-[#833ab4]/20'
              }`}
            >
              {editMode ? (
                <>
                  <FiX size={18} />
                  Cancel
                </>
              ) : (
                <>
                  <FiEdit2 size={18} />
                  Edit Collection
                </>
              )}
            </button>
          )}
        </div>

        {editMode ? (
          <div className="space-y-6">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-[#fd1d1d]/20">
              <h2 className="text-xl font-semibold text-[#833ab4] mb-4 flex items-center gap-2">
                <FiTrash2 className="text-[#fd1d1d]" />
                Select notes to delete
              </h2>
              <div className="space-y-4">
                {notes.map((note: any) => (
                  <div 
                    key={note.id} 
                    className={`flex items-start gap-4 p-4 rounded-xl transition-all ${
                      selectedToDelete.includes(note.id)
                        ? 'bg-[#fd1d1d]/5 border border-[#fd1d1d]/30'
                        : 'bg-white hover:bg-[#833ab4]/5 border border-[#833ab4]/10'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={selectedToDelete.includes(note.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedToDelete([...selectedToDelete, note.id]);
                        } else {
                          setSelectedToDelete(selectedToDelete.filter(id => id !== note.id));
                        }
                      }}
                      className="mt-1 h-5 w-5 text-[#fd1d1d] rounded-lg border-[#fd1d1d]/50 focus:ring-[#fd1d1d]/50"
                    />
                    <div className="flex-1">
                      <h3 className="font-medium text-[#833ab4]">{note.title}</h3>
                      <p className="text-[#833ab4]/80 text-sm mt-1 line-clamp-2">{note.content}</p>
                    </div>
                  </div>
                ))}
              </div>
              {selectedToDelete.length > 0 && (
                <div className="mt-8 flex justify-end">
                  <button
                    onClick={handleDelete}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white rounded-xl hover:shadow-lg transition-all"
                  >
                    <FiTrash2 size={18} />
                    Delete {selectedToDelete.length} selected
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : notes.length === 0 ? (
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-12 text-center border border-[#833ab4]/20 max-w-2xl mx-auto">
            <div className="w-24 h-24 bg-gradient-to-r from-[#833ab4]/10 to-[#fcb045]/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <FiPlus className="w-10 h-10 text-[#fd1d1d]" />
            </div>
            <h2 className="text-2xl font-semibold text-[#833ab4] mb-3">Your BrainDump awaits</h2>
            <p className="text-[#833ab4]/80 mb-8 max-w-md mx-auto">
              Save golden nuggets from your mock interviews to build your personal knowledge base.
            </p>
            <a 
              href="/mock-interview" 
              className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white rounded-xl hover:shadow-lg transition-all"
            >
              Start New Interview
            </a>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {notes.map((note: any) => (
              <div 
                key={note.id} 
                className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden border border-[#833ab4]/10 hover:shadow-md transition-all hover:border-[#fd1d1d]/30 group"
              >
                <div className="h-2 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045]"></div>
                <div className="p-6">
                  <h3 className="font-semibold text-lg text-[#833ab4] mb-3 group-hover:text-[#fd1d1d] transition">
                    {note.title}
                  </h3>
                  <div className="prose prose-sm text-[#833ab4]/80 whitespace-pre-line mb-4">
                    {note.content}
                  </div>
                  <div className="mt-4 pt-4 border-t border-[#833ab4]/10 flex justify-between items-center">
                    <div className="flex gap-2">
                      {note.tags?.map((tag: string) => (
                        <span 
                          key={tag} 
                          className="text-xs px-2.5 py-1 rounded-full bg-gradient-to-r from-[#833ab4]/10 to-[#fcb045]/10 text-[#833ab4]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs text-[#833ab4]/60">
                      {new Date(note.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
