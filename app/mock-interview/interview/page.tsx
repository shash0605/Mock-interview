'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import clsx from 'clsx';

type Question = {
  id: number;
  type: 'text' | 'mcq' | 'code';
  question: string;
  options?: string[];
  answer?: string;
  difficulty?: string;
  role?: string;
};

type Answer = {
  question: string;
  answer: string;
  score: number;
  emoji: string;
  explanation: string;
  correctAnswer?: string;
  difficulty?: string;
  role?: string;
};

export default function InterviewPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [response, setResponse] = useState('');
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [loading, setLoading] = useState(true);
  const [timer, setTimer] = useState(45);
  const [showFeedback, setShowFeedback] = useState(false);
  const [currentEmoji, setCurrentEmoji] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchQuestions = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const count = searchParams.get('count') || '3';
      const difficulty = searchParams.get('difficulty') || 'Medium';
      const role = searchParams.get('role') || 'Frontend Developer';
      
      const res = await fetch(
        `/api/mock-interview/start?count=${count}` +
        `&difficulty=${difficulty}` +
        `&role=${role}`
      );
      
      if (!res.ok) {
        throw new Error(`Server responded with status ${res.status}`);
      }
      
      const data = await res.json();
      
      if (!data || data.length === 0) {
        throw new Error('No questions available for the selected criteria');
      }
      
      setQuestions(data);
    } catch (err) {
      console.error('Failed to fetch questions:', err);
      setError(err instanceof Error ? err.message : 'Failed to load questions');
    } finally {
      setLoading(false);
    }
  }, [searchParams]);

  useEffect(() => {
    fetchQuestions();
  }, [fetchQuestions]);

  const handleRetry = () => {
    fetchQuestions();
  };

  const isAnswerIrrelevant = useCallback((answer: string): boolean => {
    answer = answer.trim().toLowerCase();
    if (answer.length < 3) return true;
    const hasLetters = /[a-z]/.test(answer);
    const hasMeaningfulChars = /[a-z]{4,}/.test(answer);
    const isRandomMashing = hasLetters && !hasMeaningfulChars;
    const hasRepeats = /(.)\1{3,}/.test(answer);
    const hasNoVowels = answer.length > 5 && !/[aeiouy]/.test(answer);
    return isRandomMashing || hasRepeats || hasNoVowels;
  }, []);

  const evaluateWithDeepSeek = useCallback(async (question: Question, userAnswer: string) => {
    if (isAnswerIrrelevant(userAnswer)) {
      return {
        score: -1,
        emoji: '👎',
        explanation: 'Response is completely unrelated to the question'
      };
    }

    if (question.type === 'mcq') {
      const isCorrect = userAnswer.trim().toLowerCase() === question.answer?.trim().toLowerCase();
      return {
        score: isCorrect ? 3 : 0,
        emoji: isCorrect ? '✅' : '❌',
        explanation: isCorrect 
          ? 'Correct answer! Well done.' 
          : `The correct answer was: ${question.answer}`
      };
    }

    try {
      const response = await fetch('https://api.deepseek.com/v1/evaluate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.NEXT_PUBLIC_DEEPSEEK_API_KEY}`
        },
        body: JSON.stringify({
          question: question.question,
          answer: userAnswer,
          evaluation_criteria: {
            technical_accuracy: 0.4,
            completeness: 0.3,
            clarity: 0.2,
            best_practices: 0.1
          },
          context: {
            difficulty: searchParams.get('difficulty') || 'Medium',
            role: searchParams.get('role') || 'Frontend Developer',
            question_type: question.type
          }
        })
      });

      if (!response.ok) throw new Error(`API Error: ${response.status}`);

      const data = await response.json();
      const score = parseFloat(data.score.toFixed(1));

      let emoji = '🫤';
      if (score >= 2.8) emoji = '🫡';
      else if (score >= 2.0) emoji = '👏';
      else if (score >= 1.0) emoji = '👍';
      else if (score < 0) emoji = '👎';

      return {
        score,
        emoji,
        explanation: data.feedback || getDefaultFeedback(score, question.type)
      };

    } catch (error) {
      console.error('DeepSeek API Error:', error);
      return evaluateFallback(userAnswer, question.type);
    }
  }, [isAnswerIrrelevant, searchParams]);

  const getDefaultFeedback = (score: number, type: 'text' | 'code' | 'mcq'): string => {
    if (score >= 2.8) return type === 'code' ? 'Excellent code solution! 🎯' : 'Perfect answer!';
    if (score >= 2.0) return type === 'code' ? 'Good implementation' : 'Great answer';
    if (score >= 1.0) return type === 'code' ? 'Basic solution' : 'Adequate answer';
    if (score >= 0) return type === 'code' ? 'Incomplete code' : 'Needs improvement';
    return 'Completely unrelated to the question';
  };

  const evaluateFallback = (answer: string, type: 'text' | 'code' | 'mcq') => {
    if (isAnswerIrrelevant(answer)) {
      return { score: -1, emoji: '👎', explanation: 'Response is completely unrelated to the question' };
    }

    const answerLength = answer.length;
    const techKeywords = ["react", "component", "state", "hook", "effect", "render"];
    const keywordCount = techKeywords.filter(kw => answer.toLowerCase().includes(kw.toLowerCase())).length;

    if (type === 'code') {
      const hasStructure = answer.includes('function') || answer.includes('const') || answer.includes('return');
      const hasLogic = answer.includes('=>') || answer.includes('if') || answer.includes('for');
      
      if (answerLength > 150 && hasStructure && hasLogic && keywordCount >= 3) {
        return { score: 3, emoji: '🫡', explanation: 'Well-structured code solution' };
      }
      if (answerLength > 80 && hasStructure && keywordCount >= 2) {
        return { score: 2, emoji: '👏', explanation: 'Good code structure' };
      }
      if (answerLength > 30) {
        return { score: 1, emoji: '👍', explanation: 'Partial solution needs more work' };
      }
      return { score: 0, emoji: '🫤', explanation: 'Incomplete code solution' };
    }

    if (keywordCount >= 4 && answerLength > 100) {
      return { score: 3, emoji: '🫡', explanation: 'Comprehensive answer covering key concepts' };
    }
    if (keywordCount >= 2 && answerLength > 50) {
      return { score: 2, emoji: '👏', explanation: 'Good answer with several key points' };
    }
    if (answerLength > 20) {
      return { score: 1, emoji: '👍', explanation: 'Basic answer needs more detail' };
    }
    return { score: 0, emoji: '🫤', explanation: 'Incomplete answer missing key concepts' };
  };

  const handleSubmit = useCallback(async () => {
    if (!questions[currentIndex] || !response.trim() || isSubmitting) return;
    
    setIsSubmitting(true);
    
    const evaluation = await evaluateWithDeepSeek(questions[currentIndex], response);
    
    const newAnswer: Answer = {
      question: questions[currentIndex].question,
      answer: response,
      score: evaluation.score,
      emoji: evaluation.emoji,
      explanation: evaluation.explanation,
      correctAnswer: questions[currentIndex].answer || evaluation.explanation,
      difficulty: searchParams.get('difficulty') || 'Medium',
      role: searchParams.get('role') || 'Frontend Developer'
    };

    setCurrentEmoji(evaluation.emoji);
    setShowFeedback(true);
    
    setTimeout(() => {
      setAnswers(prev => [...prev, newAnswer]);
      setShowFeedback(false);
      
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(prev => prev + 1);
        setResponse('');
        setTimer(45);
      } else {
        const totalScore = [...answers, newAnswer].reduce((sum, a) => sum + a.score, 0);
        const maxScore = questions.length * 3;
        
        router.push(
          `/mock-interview/feedback?score=${totalScore}` +
          `&max=${maxScore}` +
          `&difficulty=${searchParams.get('difficulty')}` +
          `&role=${searchParams.get('role')}` +
          `&answers=${encodeURIComponent(JSON.stringify([...answers, newAnswer]))}`
        );
      }
      
      setIsSubmitting(false);
    }, 1000);
  }, [currentIndex, questions, response, isSubmitting, evaluateWithDeepSeek, answers, router, searchParams]);

  useEffect(() => {
    if (!questions.length || currentIndex >= questions.length) return;

    const interval = setInterval(() => {
      setTimer(prev => {
        if (prev <= 0) {
          clearInterval(interval);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentIndex, questions.length, handleSubmit]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#833ab4]/30 border-t-[#833ab4] rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-lg text-[#833ab4]">Loading questions...</p>
        </div>
      </div>
    );
  }

  if (error || !questions.length) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center p-6 bg-white rounded-xl shadow-md max-w-md">
          <h2 className="text-xl font-bold text-[#833ab4] mb-2">No Questions Available</h2>
          <p className="text-gray-600 mb-4">{error || 'We couldnt load any questions. Please try again later.'}</p>
          <button 
            onClick={handleRetry}
            className="px-4 py-2 bg-[#833ab4]/10 text-[#833ab4] rounded-md hover:bg-[#833ab4]/20 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const progressPercent = (timer / 45) * 100;

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-[#833ab4]/10 via-[#fd1d1d]/10 to-[#fcb045]/10">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6 p-4 bg-white/80 rounded-lg shadow-sm border border-[#833ab4]/20">
          <div className="flex flex-wrap justify-between items-center">
            <div className="mb-2 sm:mb-0">
              <span className="font-medium text-[#833ab4]">Role:</span> 
              <span className="ml-2">{searchParams.get('role') || 'Frontend Developer'}</span>
            </div>
            <div className="mb-2 sm:mb-0">
              <span className="font-medium text-[#833ab4]">Difficulty:</span> 
              <span className="ml-2">{searchParams.get('difficulty') || 'Medium'}</span>
            </div>
            <div>
              <span className="font-medium text-[#833ab4]">Questions:</span> 
              <span className="ml-2">{questions.length}</span>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-4 mb-6">
          {questions.map((_, index) => (
            <div key={index} className={clsx(
              "w-12 h-12 rounded-full flex items-center justify-center text-2xl border-2",
              index < currentIndex ? "bg-[#833ab4]/10 border-[#833ab4]/30" : "bg-white border-gray-200",
              index === currentIndex && "border-[#833ab4]"
            )}>
              {index < currentIndex ? answers[index]?.emoji : 
               index === currentIndex ? '⏳' : '•'}
            </div>
          ))}
        </div>

        <div className="w-full bg-[#833ab4]/10 rounded-full h-2 mb-6 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] h-2 transition-all duration-300" 
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="bg-white p-8 rounded-xl shadow-md border border-[#833ab4]/20 relative">
          {showFeedback && (
            <div className="absolute inset-0 bg-white bg-opacity-90 flex items-center justify-center z-10">
              <span className="text-6xl animate-bounce">
                {currentEmoji}
              </span>
            </div>
          )}

          <h2 className="text-2xl font-bold mb-4">Question {currentIndex + 1}/{questions.length}</h2>
          <p className="mb-6 text-lg">{currentQuestion.question}</p>

          {currentQuestion.type === 'mcq' ? (
            <div className="space-y-3">
              {currentQuestion.options?.map((option, i) => (
                <button
                  key={i}
                  onClick={() => setResponse(option)}
                  className={clsx(
                    'w-full p-4 text-left rounded-lg border transition-all',
                    response === option 
                      ? 'bg-[#833ab4]/10 border-[#833ab4] scale-[1.02]' 
                      : 'bg-gray-50 hover:bg-[#833ab4]/5'
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
          ) : (
            <textarea
              rows={currentQuestion.type === 'code' ? 8 : 4}
              value={response}
              onChange={(e) => setResponse(e.target.value)}
              className={clsx(
                'w-full p-4 border rounded-md focus:ring-2 focus:ring-[#833ab4]',
                currentQuestion.type === 'code' ? 'font-mono bg-gray-50' : 'bg-white'
              )}
              placeholder={
                currentQuestion.type === 'code' 
                  ? '// Write your code here...' 
                  : 'Type your answer...'
              }
            />
          )}

          <div className="flex justify-between items-center mt-6">
            <div className="text-[#833ab4] font-medium">
              Time remaining: {timer}s
            </div>
            <button
              onClick={handleSubmit}
              disabled={!response.trim() || isSubmitting}
              className={clsx(
                'px-6 py-3 rounded-lg font-medium transition-all',
                !response.trim() || isSubmitting
                  ? 'bg-gray-200 text-gray-500 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white hover:shadow-md'
              )}
            >
              {isSubmitting ? 'Processing...' : 
               currentIndex < questions.length - 1 ? 'Next Question' : 'Finish Interview'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}