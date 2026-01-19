import { NextRequest, NextResponse } from 'next/server';

const questionBank = [
  // Frontend Questions (12)
  {
    id: 1,
    type: 'text',
    question: 'What are React key features?',
    answer: 'Component-based architecture, Virtual DOM, JSX syntax, Unidirectional data flow',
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
    answer: 'function Counter() {\n  const [count, setCount] = useState(0);\n  return (\n    <div>\n      <p>{count}</p>\n      <button onClick={() => setCount(c => c + 1)}>Increment</button>\n    </div>\n  );\n}',
    difficulty: 'Beginner',
    role: 'Frontend Developer'
  },
  // ... add 9 more frontend questions with varying difficulties

  // Data Science Questions (12)
  {
    id: 101,
    type: 'text',
    question: 'What is the difference between supervised and unsupervised learning?',
    answer: 'Supervised learning uses labeled data to train models, while unsupervised learning finds patterns in unlabeled data',
    difficulty: 'Beginner',
    role: 'Data Scientist'
  },
  {
    id: 102,
    type: 'mcq',
    question: 'Which library is used for dataframes in Python?',
    options: ['NumPy', 'Pandas', 'Matplotlib', 'TensorFlow'],
    answer: 'Pandas',
    difficulty: 'Beginner',
    role: 'Data Scientist'
  },
  {
    id: 103,
    type: 'code',
    question: 'Write Python code to load a CSV file using Pandas',
    answer: 'import pandas as pd\ndata = pd.read_csv("filename.csv")',
    difficulty: 'Beginner',
    role: 'Data Scientist'
  },
  // ... add 9 more data science questions with varying difficulties

  // Backend Questions (12)
  {
    id: 201,
    type: 'text',
    question: 'Explain RESTful API principles',
    answer: 'Client-server architecture, Statelessness, Cacheability, Uniform interface, Layered system',
    difficulty: 'Beginner',
    role: 'Backend Developer'
  },
  {
    id: 202,
    type: 'mcq',
    question: 'Which HTTP method is used for creating resources?',
    options: ['GET', 'POST', 'PUT', 'DELETE'],
    answer: 'POST',
    difficulty: 'Beginner',
    role: 'Backend Developer'
  },
  {
    id: 203,
    type: 'code',
    question: 'Write a simple Express.js route',
    answer: 'app.get("/", (req, res) => {\n  res.send("Hello");\n});',
    difficulty: 'Beginner',
    role: 'Backend Developer'
  },
  // ... add 9 more backend questions with varying difficulties
];

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const count = Math.min(parseInt(searchParams.get('count') || '3'), 10); // Max 10 questions
  const difficulty = searchParams.get('difficulty') || 'Beginner';
  const role = searchParams.get('role') || 'Frontend Developer';

  // Filter questions by role and difficulty
  let filtered = questionBank.filter(q => q.role === role);
  
  if (difficulty !== 'All') {
    filtered = filtered.filter(q => 
      difficulty === 'Advanced' || 
      q.difficulty === difficulty ||
      (difficulty === 'Intermediate' && q.difficulty !== 'Advanced')
    );
  }

  // Shuffle and select questions
  const shuffled = [...filtered].sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, count);

  if (selected.length === 0) {
    return NextResponse.json(
      { error: 'No questions available for the selected criteria' },
      { status: 404 }
    );
  }

  return NextResponse.json(selected);
}