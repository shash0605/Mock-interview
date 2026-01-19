// src/app/api/mock-interview/feedback/route.ts
import { NextResponse } from 'next/server';
import { type NextRequest } from 'next/server';

type Answer = {
  question: string;
  answer: string;
  score: number;
  explanation: string;
  correctAnswer?: string;
};

type FeedbackRequest = {
  sessionId: string;
  answers: Answer[];
  score: number;
  maxScore: number;
  difficulty: string;
  role: string;
};

export async function POST(request: NextRequest) {
  try {
    const body: FeedbackRequest = await request.json();
    
    // 1. Validate request data
    if (!body.sessionId || !body.answers) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // 2. Process the feedback (in a real app, you would save to database)
    const analysis = analyzeAnswers(body.answers);
    
    // 3. Prepare response
    return NextResponse.json({
      sessionId: body.sessionId,
      score: body.score,
      maxScore: body.maxScore,
      percentage: Math.round((body.score / body.maxScore) * 100),
      difficulty: body.difficulty,
      role: body.role,
      analysis,
      strengths: findStrengths(body.answers),
      weaknesses: findWeaknesses(body.answers),
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Feedback processing error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Helper functions (would be in separate utils file in production)
function analyzeAnswers(answers: Answer[]) {
  return {
    totalQuestions: answers.length,
    averageScore: parseFloat((answers.reduce((sum, a) => sum + a.score, 0) / answers.length).toFixed(2)),
    correctAnswers: answers.filter(a => a.score >= 2.5).length,
    needsWork: answers.filter(a => a.score < 1.5).length
  };
}

function findStrengths(answers: Answer[]) {
  return answers
    .filter(a => a.score >= 2.5)
    .map(a => a.question.substring(0, 50) + '...');
}

function findWeaknesses(answers: Answer[]) {
  return answers
    .filter(a => a.score < 1.5)
    .map(a => ({
      question: a.question.substring(0, 50) + '...',
      suggestion: a.explanation
    }));
}