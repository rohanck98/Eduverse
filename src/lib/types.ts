export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  modelUrl: string | null;
  quiz: QuizQuestion[];
  ageGroup: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface Subject {
  id: string;
  title: string;
  description: string;
  imageId: string;
  topics: Topic[];
}

export interface QuizResult {
  topicId: string;
  score: number;
  totalQuestions: number;
  date: number;
}
