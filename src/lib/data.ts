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
  { id: '1', name: 'KEERTHANA', email: 'kirthipk5@gmail.com', role: 'Admin' },
  { id: '2', name: 'Dr. Alan Grant', email: 'teacher@autograd.com', role: 'Teacher' },
  { id: '3', name: 'Riya', email: 'student@autograd.com', role: 'Student' },
  { id: '4', name: 'Dr. Ian Malcolm', email: 'imalcolm@autograd.com', role: 'Teacher' },
  { id: '5', name: 'Vishnu', email: 'tmurphy@autograd.com', role: 'Student' },
  { id: '6', name: 'Simrah', email: 'esattler@autograd.com', role: 'Student' },
  { id: '7', name: 'Vinutha Naik', email: 'vinutha@gmail.com', role: 'Student' },
  { id: '8', name: 'abinas v', email: 'abinas@autograd.com', role: 'Teacher' },
  { id: '9', name: 'safmina', email: 'safmina@autograd.com', role: 'Teacher' },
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
    studentName: 'Riya', 
    courseName: 'Circuit Analysis', 
    date: '2024-05-20', 
    grade: 'A+',
    questionBreakdown: [
      { question: 'State Ohm\'s Law.', extractedAnswer: 'V = IR, where V is voltage, I is current, and R is resistance.', aiFeedback: 'Perfectly stated. This is the fundamental equation for circuit analysis.', score: 10, maxScore: 10 },
      { question: 'What is Kirchhoff\'s Current Law (KCL)?', extractedAnswer: 'The sum of currents entering a node is equal to the sum of currents leaving the node.', aiFeedback: 'Correct. This demonstrates a clear understanding of the principle of conservation of charge.', score: 10, maxScore: 10 }
    ]
  },
  { 
    id: 'e2', 
    studentName: 'Vishnu', 
    courseName: 'Advanced Algorithmic Design', 
    date: '2024-05-18', 
    grade: 'F',
    questionBreakdown: [
      { question: 'What is the time complexity of a binary search?', extractedAnswer: 'O(n)', aiFeedback: 'Incorrect. This is the complexity for a linear search. A binary search is much more efficient because it halves the search space with each step.', score: 2, maxScore: 10 },
      { question: 'Describe Dijkstra\'s algorithm.', extractedAnswer: 'It finds the shortest path in a graph.', aiFeedback: 'This is too brief. You need to describe *how* it finds the shortest path, mentioning concepts like nodes, edges, weights, and the use of a priority queue. Your answer lacks the necessary detail.', score: 3, maxScore: 10 },
      { question: 'What is a hash collision?', extractedAnswer: 'I don\'t know.', aiFeedback: 'This question was left unanswered. A hash collision occurs when two different keys produce the same hash value.', score: 0, maxScore: 10 }
    ]
  },
  { 
    id: 'e3', 
    studentName: 'Simrah', 
    courseName: 'History of Ancient Civilizations', 
    date: '2024-05-15', 
    grade: 'A',
    questionBreakdown: [
        { question: 'Describe the function of the pyramids in Ancient Egypt.', extractedAnswer: 'They were tombs for the pharaohs, built to protect them in the afterlife.', aiFeedback: 'Accurate and well-stated. You could also have mentioned their religious significance and the complex construction process.', score: 9, maxScore: 10 },
        { question: 'Who was Julius Caesar?', extractedAnswer: 'A Roman general and dictator who was assassinated.', aiFeedback: 'Correct. You captured the key points of his life and death.', score: 10, maxScore: 10 }
    ]
  },
];
