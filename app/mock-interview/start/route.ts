// src/app/api/mock-interview/start/route.ts
import { NextResponse } from 'next/server';

// Question bank with metadata
const questionBank = [
  // Frontend Questions
  {
    id: 1,
    type: 'text',
    question: 'What are the key features of React?',
    answer: 'Component-based, Virtual DOM, JSX, Unidirectional data flow',
    difficulty: 'Beginner',
    role: 'Frontend Developer'
  },
  {
    id: 2,
    type: 'mcq',
    question: 'Which hook is used for side effects?',
    options: ['useState', 'useEffect', 'useContext', 'useReducer'],
    answer: 'useEffect',
    difficulty: 'Beginner',
    role: 'Frontend Developer'
  },
  {
    id: 3,
    type: 'code',
    question: 'Write a simple counter component',
    answer: `function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount(c => c + 1)}>Increment</button>
    </div>
  );
}`,
    difficulty: 'Intermediate',
    role: 'Frontend Developer'
  },
  {
    id: 4,
    type: 'text',
    question: 'Explain the Virtual DOM in React',
    answer: 'A lightweight copy of the real DOM that React uses for performance optimization',
    difficulty: 'Intermediate',
    role: 'Frontend Developer'
  },
  {
    id: 5,
    type: 'code',
    question: 'Implement a custom hook for fetching data',
    answer: `function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      });
  }, [url]);

  return { data, loading };
}`,
    difficulty: 'Advanced',
    role: 'Frontend Developer'
  },

  // Backend Questions
  {
    id: 6,
    type: 'text',
    question: 'What is REST API?',
    answer: 'An architectural style for designing networked applications using HTTP',
    difficulty: 'Beginner',
    role: 'Backend Developer'
  },
  {
    id: 7,
    type: 'mcq',
    question: 'Which HTTP method is used for creating resources?',
    options: ['GET', 'POST', 'PUT', 'DELETE'],
    answer: 'POST',
    difficulty: 'Beginner',
    role: 'Backend Developer'
  },

  // Full Stack Questions
  {
    id: 8,
    type: 'text',
    question: 'Explain the difference between authentication and authorization',
    answer: 'Authentication verifies identity, authorization determines access rights',
    difficulty: 'Intermediate',
    role: 'Full Stack Developer'
  },

  // Data Scientist Questions
  {
    id: 9,
    type: 'text',
    question: 'What is the difference between supervised and unsupervised learning?',
    answer: 'Supervised uses labeled data, unsupervised finds patterns in unlabeled data',
    difficulty: 'Beginner',
    role: 'Data Scientist'
  }
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const count = Number(searchParams.get('count')) || 3;
  const difficulty = searchParams.get('difficulty') || 'Medium';
  const role = searchParams.get('role') || 'Frontend Developer';

  // Filter questions based on parameters
  const filteredQuestions = questionBank
    .filter(q => q.role === role)
    .filter(q => {
      if (difficulty === 'Beginner') return q.difficulty === 'Beginner';
      if (difficulty === 'Intermediate') return ['Beginner', 'Intermediate'].includes(q.difficulty);
      if (difficulty === 'Advanced') return true; // Advanced gets all questions
      return true; // Default case
    })
    .sort(() => Math.random() - 0.5) // Shuffle questions
    .slice(0, count); // Take requested number

  return NextResponse.json(filteredQuestions);
}