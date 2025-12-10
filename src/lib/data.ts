import { EvaluateAnswerSheetOutput } from "@/ai/schemas";

export type User = {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Teacher' | 'Student';
};

export type Course = {
  id: string;
  title: string;
  description: string;
  teacher: string;
  imageUrl: string;
  imageHint: string;
};

export type Grade = {
    id: string;
    course: string;
    assignment: string;
    grade: string;
    date: string;
}

export type Evaluation = Omit<EvaluateAnswerSheetOutput, 'overallGrade'> & {
  id: string;
  date: string;
  grade: string; // This is the overallGrade, just named differently for historical reasons
};


export const users: User[] = [
  { id: '1', name: 'Admin User', email: 'admin@autograd.com', role: 'Admin' },
  { id: '2', name: 'Dr. Alan Grant', email: 'teacher@autograd.com', role: 'Teacher' },
  { id: '3', name: 'Lex Murphy', email: 'student@autograd.com', role: 'Student' },
  { id: '4', name: 'Dr. Ian Malcolm', email: 'imalcolm@autograd.com', role: 'Teacher' },
  { id: '5', name: 'Tim Murphy', email: 'tmurphy@autograd.com', role: 'Student' },
  { id: '6', name: 'Ellie Sattler', email: 'esattler@autograd.com', role: 'Student' },
  { id: '7', name: 'John Hammond', email: 'jhammond@autograd.com', role: 'Admin' },
];

export const courses: Course[] = [
    {
      id: 'C001',
      title: 'Introduction to Quantum Physics',
      description: 'Explore the strange and fascinating world of quantum mechanics. No prior quantum experience necessary.',
      teacher: 'Dr. Alan Grant',
      imageUrl: 'https://picsum.photos/seed/c1/600/400',
      imageHint: 'atom physics'
    },
    {
      id: 'C002',
      title: 'Advanced Algorithmic Design',
      description: 'Dive deep into data structures and algorithms, focusing on efficiency and real-world applications.',
      teacher: 'Dr. Ian Malcolm',
      imageUrl: 'https://picsum.photos/seed/c2/600/400',
      imageHint: 'code abstract'
    },
    {
      id: 'C003',
      title: 'History of Ancient Civilizations',
      description: 'A journey through time to the great empires of the past, from ancient Egypt to the Roman Empire.',
      teacher: 'Dr. Alan Grant',
      imageUrl: 'https://picsum.photos/seed/c3/600/400',
      imageHint: 'ancient ruins'
    },
    {
      id: 'C004',
      title: 'Creative Writing Workshop',
      description: 'Hone your storytelling skills and find your unique voice in this collaborative writing workshop.',
      teacher: 'Dr. Ian Malcolm',
      imageUrl: 'https://picsum.photos/seed/c4/600/400',
      imageHint: 'writing journal'
    },
];

export const grades: Grade[] = [
    { id: 'g1', course: 'Introduction to Quantum Physics', assignment: 'Midterm Exam', grade: 'A-', date: '2024-05-15' },
    { id: 'g2', course: 'Advanced Algorithmic Design', assignment: 'Homework 3', grade: 'B+', date: '2024-05-12' },
    { id: 'g3', course: 'History of Ancient Civilizations', assignment: 'Final Paper', grade: 'A', date: '2024-05-10' },
    { id: 'g4', course: 'Introduction to Quantum Physics', assignment: 'Lab Report 2', grade: 'A', date: '2024-05-02' },
]

export const evaluationHistory: Evaluation[] = [
  { 
    id: 'e1', 
    studentName: 'Lex Murphy', 
    courseName: 'Introduction to Quantum Physics', 
    date: '2024-05-20', 
    grade: 'A-',
    questionBreakdown: [
      { question: 'What is wave-particle duality?', extractedAnswer: 'It means things can be both waves and particles at the same time.', aiFeedback: 'Correct, but a bit simplistic. A more complete answer would mention that quantum objects exhibit properties of both, depending on how they are measured.', score: 8, maxScore: 10 },
      { question: 'Explain the Heisenberg Uncertainty Principle.', extractedAnswer: 'You cannot know both the position and momentum of a particle.', aiFeedback: 'Excellent and concise. This captures the core idea perfectly.', score: 10, maxScore: 10 }
    ]
  },
  { 
    id: 'e2', 
    studentName: 'Tim Murphy', 
    courseName: 'Advanced Algorithmic Design', 
    date: '2024-05-18', 
    grade: 'B',
    questionBreakdown: [
      { question: 'What is the time complexity of a binary search?', extractedAnswer: 'O(log n)', aiFeedback: 'Correct!', score: 10, maxScore: 10 },
      { question: 'Describe Dijkstra\'s algorithm.', extractedAnswer: 'It finds the shortest path in a graph. It uses a priority queue.', aiFeedback: 'Good start. You should also mention that it works for graphs with non-negative edge weights.', score: 7, maxScore: 10 }
    ]
  },
  { 
    id: 'e3', 
    studentName: 'Ellie Sattler', 
    courseName: 'History of Ancient Civilizations', 
    date: '2024-05-15', 
    grade: 'A',
    questionBreakdown: [
        { question: 'Describe the function of the pyramids in Ancient Egypt.', extractedAnswer: 'They were tombs for the pharaohs, built to protect them in the afterlife.', aiFeedback: 'Accurate and well-stated. You could also have mentioned their religious significance and the complex construction process.', score: 9, maxScore: 10 },
        { question: 'Who was Julius Caesar?', extractedAnswer: 'A Roman general and dictator who was assassinated.', aiFeedback: 'Correct. You captured the key points of his life and death.', score: 10, maxScore: 10 }
    ]
  },
];
