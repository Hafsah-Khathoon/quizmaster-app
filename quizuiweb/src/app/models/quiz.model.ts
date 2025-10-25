export interface Quiz {
  id?: number;
  title: string;
  description: string;
  timeLimit: number;
  totalQuestions: number;
  createdAt?: string;
  updatedAt?: string;
  questions?: Question[];
  attempts?: QuizAttempt[];
}

export interface Question {
  id?: number;
  questionText: string;
  questionType: string;
  points: number;
  quiz?: Quiz;
  options?: Option[];
}

export interface Option {
  id?: number;
  optionText: string;
  isCorrect: boolean;
  question?: Question;
}

export interface QuizAttempt {
  id?: number;
  user?: User;
  quiz?: Quiz;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  attemptDate?: string;
  timeSpent: number;
  userAnswers?: UserAnswer[];
}

export interface UserAnswer {
  id?: number;
  quizAttempt?: QuizAttempt;
  question?: Question;
  selectedOption?: Option;
  isCorrect: boolean;
  timeSpent: number;
}

export interface User {
  id?: number;
  email: string;
  password?: string;
  name: string;
  role: string;
}

export interface UserAnswerSubmission {
  questionId: number;
  selectedOptionId: number;
  timeSpent: number;
}





