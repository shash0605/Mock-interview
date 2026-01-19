interface EvaluationResult {
  score: number;
  emoji: string;
  feedback: string;
}

export const evaluateAnswer = async (
  question: string, 
  answer: string, 
  correctAnswer?: string
): Promise<EvaluationResult> => {
  try {
    // For MCQ questions
    if (correctAnswer) {
      const isCorrect = answer.trim().toLowerCase() === correctAnswer.trim().toLowerCase();
      return {
        score: isCorrect ? 3 : 0,
        emoji: isCorrect ? '✅' : '❌',
        feedback: isCorrect 
          ? 'Perfect answer! 🎯' 
          : `The correct answer was: ${correctAnswer}`
      };
    }

    // For subjective/code answers
    const response = await fetch('https://api.deepseek.com/v1/evaluate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.DEEPSEEK_API_KEY}`
      },
      body: JSON.stringify({
        question,
        answer,
        evaluation_criteria: {
          technical_accuracy: 0.4,
          completeness: 0.3,
          clarity: 0.2,
          best_practices: 0.1
        }
      })
    });

    if (!response.ok) throw new Error('Evaluation failed');

    const data = await response.json();
    const score = parseFloat(data.score.toFixed(1));

    return {
      score,
      emoji: getEmojiForScore(score),
      feedback: data.feedback || getDefaultFeedback(score)
    };

  } catch (error) {
    console.error('Evaluation error:', error);
    return {
      score: -1,
      emoji: '👎',
      feedback: 'Unable to evaluate this response'
    };
  }
};

const getEmojiForScore = (score: number): string => {
  if (score >= 2.8) return '🫡';  // 3 - Excellent
  if (score >= 2.0) return '👏';  // 2 - Great
  if (score >= 1.0) return '👍';  // 1 - Good
  if (score >= 0) return '🫤';    // 0 - Needs improvement
  return '👎';                    // -1 - Completely wrong
};

const getDefaultFeedback = (score: number): string => {
  if (score >= 2.8) return 'Excellent answer! Covers all key points perfectly.';
  if (score >= 2.0) return 'Great answer! Contains all important concepts.';
  if (score >= 1.0) return 'Good attempt, but could use more detail.';
  if (score >= 0) return 'Needs improvement - missing key concepts.';
  return 'Response is completely unrelated to the question.';
};