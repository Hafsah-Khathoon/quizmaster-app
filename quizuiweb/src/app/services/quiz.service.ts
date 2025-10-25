import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Quiz, QuizAttempt, UserAnswerSubmission } from '../models/quiz.model';

@Injectable({
  providedIn: 'root'
})
export class QuizService {
  private apiUrl = 'http://localhost:8080/api/quiz';
  private mockQuizzes: Quiz[] = [];
  private nextId = 1;

  constructor(private http: HttpClient) {
    // Initialize with some mock data
    this.initializeMockData();
  }

  getAllQuizzes(): Observable<Quiz[]> {
    console.log('Making request to:', `${this.apiUrl}/all`);
    return this.http.get<Quiz[]>(`${this.apiUrl}/all`).pipe(
      catchError(error => {
        console.log('Backend not available, using mock data');
        return of(this.mockQuizzes);
      })
    );
  }

  getQuizById(id: number): Observable<Quiz> {
    return this.http.get<Quiz>(`${this.apiUrl}/${id}`).pipe(
      catchError(error => {
        console.log('Backend not available, using mock quiz');
        const quiz = this.mockQuizzes.find(q => q.id === id);
        if (quiz) {
          return of(quiz);
        }
        return throwError(() => new Error('Quiz not found'));
      })
    );
  }

  createQuiz(quiz: Quiz): Observable<Quiz> {
    return this.http.post<Quiz>(`${this.apiUrl}/create`, quiz).pipe(
      catchError(error => {
        console.log('Backend not available, creating mock quiz');
        const newQuiz: Quiz = {
          ...quiz,
          id: this.nextId++,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        this.mockQuizzes.push(newQuiz);
        return of(newQuiz);
      })
    );
  }

  updateQuiz(id: number, quiz: Quiz): Observable<Quiz> {
    return this.http.put<Quiz>(`${this.apiUrl}/${id}`, quiz);
  }

  getQuizAttemptsByUser(userId: number): Observable<QuizAttempt[]> {
    return this.http.get<QuizAttempt[]>(`${this.apiUrl}/attempts/user/${userId}`);
  }

  getQuizAttemptsByQuiz(quizId: number): Observable<QuizAttempt[]> {
    return this.http.get<QuizAttempt[]>(`${this.apiUrl}/attempts/quiz/${quizId}`);
  }

  submitQuizAttempt(userId: number, quizId: number, answers: UserAnswerSubmission[]): Observable<QuizAttempt> {
    return this.http.post<QuizAttempt>(`${this.apiUrl}/submit/${userId}/${quizId}`, answers).pipe(
      catchError(error => {
        console.log('Backend not available, creating mock quiz attempt');
        const mockAttempt: QuizAttempt = {
          id: Date.now(),
          score: Math.floor(Math.random() * 100),
          totalQuestions: answers.length,
          correctAnswers: Math.floor(Math.random() * answers.length),
          attemptDate: new Date().toISOString(),
          timeSpent: Math.floor(Math.random() * 300) + 60
        };
        return of(mockAttempt);
      })
    );
  }

  deleteQuiz(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      catchError(error => {
        console.log('Backend not available, deleting mock quiz');
        this.mockQuizzes = this.mockQuizzes.filter(q => q.id !== id);
        return of(void 0);
      })
    );
  }

  private initializeMockData(): void {
    this.mockQuizzes = [
      {
        id: 1,
        title: 'JavaScript Fundamentals',
        description: 'Test your knowledge of JavaScript basics including variables, functions, and objects.',
        timeLimit: 15,
        totalQuestions: 10,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        questions: [
          {
            id: 1,
            questionText: 'What is the correct way to declare a variable in JavaScript?',
            questionType: 'MULTIPLE_CHOICE',
            points: 1,
            options: [
              { id: 1, optionText: 'var myVar = 5;', isCorrect: true },
              { id: 2, optionText: 'variable myVar = 5;', isCorrect: false },
              { id: 3, optionText: 'v myVar = 5;', isCorrect: false },
              { id: 4, optionText: 'declare myVar = 5;', isCorrect: false }
            ]
          },
          {
            id: 2,
            questionText: 'Which method is used to add an element to the end of an array?',
            questionType: 'MULTIPLE_CHOICE',
            points: 1,
            options: [
              { id: 5, optionText: 'push()', isCorrect: true },
              { id: 6, optionText: 'add()', isCorrect: false },
              { id: 7, optionText: 'append()', isCorrect: false },
              { id: 8, optionText: 'insert()', isCorrect: false }
            ]
          }
        ]
      },
      {
        id: 2,
        title: 'HTML & CSS Basics',
        description: 'Fundamental concepts of HTML structure and CSS styling.',
        timeLimit: 20,
        totalQuestions: 12,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        questions: []
      },
      {
        id: 3,
        title: 'Angular Framework',
        description: 'Advanced Angular concepts including components, services, and routing.',
        timeLimit: 25,
        totalQuestions: 15,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        questions: []
      }
    ];
    this.nextId = 4;
  }
}
