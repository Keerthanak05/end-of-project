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

export type Evaluation = {
  id: string;
  studentName: string;
  courseName: string;
  date: string;
  grade: string;
}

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
  { id: 'e1', studentName: 'Lex Murphy', courseName: 'Introduction to Quantum Physics', date: '2024-05-20', grade: 'A-' },
  { id: 'e2', studentName: 'Tim Murphy', courseName: 'Advanced Algorithmic Design', date: '2024-05-18', grade: 'B' },
  { id: 'e3', studentName: 'Ellie Sattler', courseName: 'History of Ancient Civilizations', date: '2024-05-15', grade: 'A' },
  { id: 'e4', studentName: 'Lex Murphy', courseName: 'Creative Writing Workshop', date: '2024-05-12', grade: 'C+' },
  { id: 'e5', studentName: 'Tim Murphy', courseName: 'Introduction to Quantum Physics', date: '2024-05-10', grade: 'B+' },
]
