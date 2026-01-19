'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import clsx from 'clsx';

export default function FeedbackPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const score = Number(searchParams.get('score'));
  const maxScore = Number(searchParams.get('max'));
  const answers = JSON.parse(decodeURIComponent(searchParams.get('answers') || '[]'));

  const performanceLevel = score >= maxScore * 0.8 ? 'Excellent' :
                         score >= maxScore * 0.6 ? 'Good' :
                         score >= maxScore * 0.4 ? 'Okay' : 'Needs Improvement';

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#833ab4]/10 via-[#fd1d1d]/10 to-[#fcb045]/10 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Main Card */}
        <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg p-8 mb-8 overflow-hidden border border-[#833ab4]/20">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#833ab4]/10 rounded-full"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#fcb045]/10 rounded-full"></div>
          
          <div className="relative z-10 text-center">
            <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] mb-4">
              Interview Insights
            </h1>
            
            {/* Score Display */}
            <div className="flex justify-center items-center gap-8 my-6">
              <div className="bg-white p-4 rounded-xl shadow-inner min-w-[120px]">
                <div className="text-4xl font-bold text-[#fd1d1d]">{score.toFixed(1)}</div>
                <div className="text-[#833ab4]/80">Your Score</div>
              </div>
              
              <div className="bg-white p-4 rounded-xl shadow-inner min-w-[120px]">
                <div className="text-4xl font-bold text-[#833ab4]">{maxScore}</div>
                <div className="text-[#833ab4]/80">Max Score</div>
              </div>
            </div>
            
            <div className={clsx(
              "inline-block px-6 py-2 rounded-full text-lg font-medium mt-4",
              performanceLevel === 'Excellent' ? 'bg-[#833ab4]/10 text-[#833ab4]' :
              performanceLevel === 'Good' ? 'bg-[#fd1d1d]/10 text-[#fd1d1d]' :
              'bg-[#fcb045]/10 text-[#fcb045]'
            )}>
              {performanceLevel} Performance
            </div>
          </div>
        </div>

        {/* Perfectly Centered Question Indicators */}
        <div className="mb-8">
          <div className="flex justify-center">
            <div className="inline-flex flex-wrap justify-center gap-4 max-w-lg">
              {answers.map((answer: any, index: number) => (
                <div 
                  key={index} 
                  className={clsx(
                    "p-4 rounded-xl text-center transition-all duration-300 hover:scale-105 hover:shadow-md cursor-default bg-white/90 backdrop-blur-sm flex flex-col items-center justify-center",
                    "w-20 h-20", // Fixed size
                    answer.emoji === '✅' ? 'border-2 border-[#833ab4]/30 hover:border-[#833ab4]/50' :
                    answer.emoji === '👏' ? 'border-2 border-[#fd1d1d]/30 hover:border-[#fd1d1d]/50' :
                    'border-2 border-[#fcb045]/30 hover:border-[#fcb045]/50'
                  )}
                >
                  <div className="text-2xl transform hover:scale-110 transition-transform duration-200">
                    {answer.emoji}
                  </div>
                  <div className="font-medium text-[#833ab4] text-xs">Q{index+1}</div>
                  <div className="text-xs text-[#833ab4]/80">{answer.score.toFixed(1)}/3</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="text-center">
          <button
            onClick={() => router.push(`/mock-interview/result?score=${score}&max=${maxScore}&answers=${encodeURIComponent(JSON.stringify(answers))}`)}
            className="px-6 py-3 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white text-lg font-medium rounded-lg shadow-sm hover:shadow-md transition-all hover:scale-105"
          >
            See Detailed Breakdown
          </button>
        </div>
      </div>
    </div>
  );
}