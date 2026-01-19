'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { FiArrowLeft, FiCheck, FiSave } from 'react-icons/fi';

export default function SelectionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [selectedQuestions, setSelectedQuestions] = useState<string[]>([]);
  
  const questions = searchParams.get('questions') 
    ? JSON.parse(decodeURIComponent(searchParams.get('questions')!))
    : [];

  const toggleQuestion = (questionId: string) => {
    setSelectedQuestions(prev => 
      prev.includes(questionId)
        ? prev.filter(id => id !== questionId)
        : [...prev, questionId]
    );
  };

  const handleSave = () => {
    const selected = questions.filter((q: any) => selectedQuestions.includes(q.id));
    const existingNotes = JSON.parse(localStorage.getItem('brain-dump-notes') || '[]');
    const newNotes = selected.map((q: any) => ({
      id: q.id,
      title: `Interview Q: ${q.question.substring(0, 40)}...`,
      content: `QUESTION: ${q.question}\n\nANSWER: ${q.answer}\n\nFEEDBACK: ${q.explanation}`,
      tags: ['interview'],
      createdAt: new Date().toISOString()
    }));
    
    localStorage.setItem('brain-dump-notes', JSON.stringify([...existingNotes, ...newNotes]));
    router.push('/brain-dump');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#833ab4]/10 via-[#fd1d1d]/10 to-[#fcb045]/10 p-6">
      <div className="max-w-3xl mx-auto">
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-[#833ab4] hover:text-[#fd1d1d] mb-6 transition-colors"
        >
          <FiArrowLeft /> Back to results
        </button>

        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-md p-6 border border-[#fd1d1d]/20 mb-8">
          <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] mb-2">
            Select Questions to Save
          </h1>
          <p className="text-[#833ab4]/80 mb-6">Choose which questions to add to your knowledge bank</p>
          
          <div className="space-y-3">
            {questions.map((q: any) => (
              <div 
                key={q.id} 
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  selectedQuestions.includes(q.id)
                    ? 'border-[#fd1d1d] bg-[#fcb045]/5'
                    : 'border-[#833ab4]/20 hover:border-[#fd1d1d]/40 bg-white'
                }`}
                onClick={() => toggleQuestion(q.id)}
              >
                <div className="flex items-start gap-3">
                  <div className={`
                    mt-1 flex-shrink-0 h-5 w-5 rounded-full border flex items-center justify-center transition-all
                    ${selectedQuestions.includes(q.id) 
                      ? 'bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] border-transparent text-white' 
                      : 'bg-white border-[#833ab4]/40'}
                  `}>
                    {selectedQuestions.includes(q.id) && <FiCheck size={12} className="stroke-[3]" />}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-[#833ab4]">{q.question}</h3>
                    <div className="mt-1.5 text-sm text-[#833ab4]/90 line-clamp-2">{q.answer}</div>
                    {q.explanation && (
                      <div className="mt-1.5 text-xs text-[#fd1d1d]/80 line-clamp-1">
                        Feedback: {q.explanation}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={`sticky bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm border-t border-[#fd1d1d]/20 p-4 shadow-lg transition-all ${
          selectedQuestions.length > 0 ? 'translate-y-0' : 'translate-y-full'
        }`}>
          <div className="max-w-3xl mx-auto flex justify-between items-center">
            <span className="font-medium text-[#833ab4]">
              {selectedQuestions.length} selected
            </span>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white rounded-xl hover:shadow-md transition-all"
            >
              <FiSave size={16} />
              Save to BrainDump
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
