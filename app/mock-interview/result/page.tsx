'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import clsx from 'clsx';
import Link from 'next/link';

export default function ResultPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const score = Number(searchParams.get('score'));
  const maxScore = Number(searchParams.get('max'));
  const answers = JSON.parse(decodeURIComponent(searchParams.get('answers') || '[]'));

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-[#833ab4]/10 via-[#fd1d1d]/10 to-[#fcb045]/10">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] mb-2">
            Detailed Feedback
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] mx-auto rounded-full"></div>
        </div>

        {/* Score Summary */}
        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-[#833ab4]/20">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-semibold text-[#833ab4]">Your Overall Score</h2>
              <p className={clsx(
                "text-lg font-medium",
                score >= maxScore * 0.8 ? 'text-[#833ab4]' :
                score >= maxScore * 0.6 ? 'text-[#fd1d1d]' :
                'text-[#fcb045]'
              )}>
                {score.toFixed(1)}/{maxScore} ({Math.round((score/maxScore)*100)}%)
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm text-[#833ab4]/80">Performance</div>
              <div className={clsx(
                "px-3 py-1 rounded-full text-sm font-medium",
                score >= maxScore * 0.8 ? 'bg-[#833ab4]/10 text-[#833ab4]' :
                score >= maxScore * 0.6 ? 'bg-[#fd1d1d]/10 text-[#fd1d1d]' :
                'bg-[#fcb045]/10 text-[#fcb045]'
              )}>
                {score >= maxScore * 0.8 ? 'Excellent' :
                 score >= maxScore * 0.6 ? 'Good' :
                 score >= maxScore * 0.4 ? 'Okay' : 'Needs Improvement'}
              </div>
            </div>
          </div>
        </div>

        {/* Question Breakdown */}
        <div className="space-y-6">
          {answers.map((answer: any, index: number) => (
            <div key={index} className="bg-white/90 backdrop-blur-sm rounded-xl shadow-sm overflow-hidden border border-[#833ab4]/10">
              {/* Question Header */}
              <div className={clsx(
                "p-4 flex items-center",
                answer.score >= 2.8 ? 'bg-[#833ab4]/10' :
                answer.score >= 2.0 ? 'bg-[#fd1d1d]/10' :
                answer.score >= 1.0 ? 'bg-[#fcb045]/10' :
                answer.score < 0 ? 'bg-red-100/50' : 'bg-gray-100/50'
              )}>
                <div className={clsx(
                  "w-10 h-10 rounded-full flex items-center justify-center text-xl mr-3",
                  answer.score >= 2.8 ? 'bg-[#833ab4]/20 text-[#833ab4]' :
                  answer.score >= 2.0 ? 'bg-[#fd1d1d]/20 text-[#fd1d1d]' :
                  answer.score >= 1.0 ? 'bg-[#fcb045]/20 text-[#fcb045]' :
                  answer.score < 0 ? 'bg-red-200/50 text-red-600' : 'bg-gray-200/50 text-gray-600'
                )}>
                  {answer.emoji}
                </div>
                <div>
                  <h3 className="font-semibold text-[#833ab4]">Question {index + 1}</h3>
                  <div className="text-sm text-[#833ab4]/80">{answer.score.toFixed(1)}/3 points</div>
                </div>
              </div>
              
              {/* Question Content */}
              <div className="p-6 space-y-4">
                <div className="bg-[#833ab4]/5 p-4 rounded-lg">
                  <h4 className="font-medium text-[#833ab4] mb-1">Question:</h4>
                  <p className="text-[#833ab4]">{answer.question}</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-[#fd1d1d]/5 p-4 rounded-lg">
                    <h4 className="font-medium text-[#fd1d1d] mb-1">Your Answer:</h4>
                    <p className="text-[#fd1d1d] whitespace-pre-line">{answer.answer}</p>
                  </div>
                  <div className="bg-[#e6f7e6] p-4 rounded-lg">
                    <h4 className="font-medium text-[#2e7d32] mb-1">Expected Answer:</h4>
                    <p className="text-[#2e7d32] whitespace-pre-line">
                      {answer.correctAnswer || 
                       (answer.emoji === '✅' ? "Your answer was correct!" : 
                        answer.explanation.includes('correct answer was') ? 
                          answer.explanation.split('correct answer was:')[1] : 
                          "No specific expected answer provided")}
                    </p>
                  </div>
                </div>
                
                <div className="bg-[#fcb045]/5 p-4 rounded-lg">
                  <h4 className="font-medium text-[#fcb045] mb-1">Feedback:</h4>
                  <p className="text-[#fcb045]">{answer.explanation}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-6">
          <button
            onClick={() => router.push('/mock-interview')}
            className="px-6 py-3 bg-gradient-to-r from-[#833ab4]/10 to-[#fcb045]/10 text-[#833ab4] font-medium rounded-lg shadow-sm hover:shadow-md transition-all border border-[#833ab4]/20 hover:border-[#fd1d1d]/30"
          >
            Start New Interview
          </button>
          
          <Link
            href={{
              pathname: '/brain-dump/selection',
              query: { 
                questions: encodeURIComponent(
                  JSON.stringify(
                    answers.map((a: any) => ({
                      ...a,
                      id: Math.random().toString(36).slice(2)
                    }))
                ))
              }
            }}
            className="px-6 py-3 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white font-medium rounded-lg shadow-sm hover:shadow-md transition-all text-center"
          >
            Save to BrainDump
          </Link>
        </div>
      </div>
    </div>
  );
}

