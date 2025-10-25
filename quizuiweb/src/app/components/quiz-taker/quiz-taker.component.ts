import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { NzProgressModule } from 'ng-zorro-antd/progress';
import { NzAlertModule } from 'ng-zorro-antd/alert';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { FormsModule } from '@angular/forms';
import { QuizService } from '../../services/quiz.service';
import { AuthService } from '../../services/auth.service';
import { Quiz, Question, Option, UserAnswerSubmission } from '../../models/quiz.model';

@Component({
  selector: 'app-quiz-taker',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NzCardModule,
    NzButtonModule,
    NzRadioModule,
    NzProgressModule,
    NzAlertModule,
    NzModalModule
  ],
  template: `
    <div class="quiz-container" *ngIf="quiz">
      <!-- Header with user info and score -->
      <div class="quiz-header glass-card">
        <div class="header-left">
          <h1>{{ quiz.title }}</h1>
          <p class="quiz-description">{{ quiz.description }}</p>
        </div>
        <div class="header-right">
          <div class="user-info">
            <span class="user-name">👤 User</span>
            <span class="score-display">Score: 0</span>
          </div>
        </div>
      </div>

      <!-- Progress indicators -->
      <div class="progress-section">
        <div class="time-progress">
          <div class="time-label">Time Remaining</div>
          <div class="time-display">{{ formatTime(timeLimit - timeSpent) }}</div>
          <div class="progress-bar">
            <div class="progress-fill" [style.width.%]="timeProgress"></div>
          </div>
        </div>
        
        <div class="question-progress">
          <div class="progress-label">Question {{ currentQuestionIndex + 1 }} of {{ quiz.totalQuestions }}</div>
          <div class="progress-bar">
            <div class="progress-fill" [style.width.%]="questionProgress"></div>
          </div>
        </div>
      </div>

      <!-- Question Card -->
      <div class="question-card glass-card fade-in" *ngIf="currentQuestion">
        <div class="question-header">
          <h2>{{ currentQuestion.questionText }}</h2>
        </div>
        
        <div class="options-container">
          <div 
            *ngFor="let option of currentQuestion.options; let i = index" 
            class="option-card"
            [class.selected]="selectedOption === option.id"
            [class.correct]="selectedOption === option.id && option.isCorrect"
            [class.incorrect]="selectedOption === option.id && !option.isCorrect"
            (click)="onOptionSelect(option.id!)"
          >
            <div class="option-number">{{ getOptionLetter(i) }}</div>
            <div class="option-text">{{ option.optionText }}</div>
            <div class="option-indicator" *ngIf="selectedOption === option.id">
              <span *ngIf="option.isCorrect">✓</span>
              <span *ngIf="!option.isCorrect">✗</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Navigation -->
      <div class="quiz-navigation">
        <button 
          class="nav-btn secondary" 
          (click)="previousQuestion()"
          [disabled]="currentQuestionIndex === 0"
        >
          ← Previous
        </button>
        
        <button 
          class="nav-btn primary" 
          (click)="nextQuestion()"
          [disabled]="!selectedOption"
        >
          {{ currentQuestionIndex === quiz.totalQuestions - 1 ? 'Finish Quiz →' : 'Next Question →' }}
        </button>
      </div>

      <!-- Results Modal -->
      <div class="results-overlay" *ngIf="showResults" (click)="closeResults()">
        <div class="results-modal glass-card celebration" (click)="$event.stopPropagation()">
          <div class="results-header">
            <div class="celebration-icon">🎉</div>
            <h2>Quiz Complete!</h2>
          </div>
          
          <div class="score-card">
            <div class="score-circle" [class]="getScoreType()">
              <span class="score-percentage">{{ finalScore }}%</span>
            </div>
            <div class="score-details">
              <h3>{{ getScoreMessage() }}</h3>
              <p>You got {{ correctAnswers }} out of {{ quiz.totalQuestions }} questions correct!</p>
              <p>Time taken: {{ formatTime(timeSpent) }}</p>
            </div>
          </div>
          
          <div class="result-actions">
            <button class="action-btn primary" (click)="retryQuiz()">
              🔄 Retry Quiz
            </button>
            <button class="action-btn secondary" (click)="goToHistory()">
              📊 View History
            </button>
            <button class="action-btn tertiary" (click)="goHome()">
              🏠 Home
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .quiz-container {
      max-width: 1000px;
      margin: 0 auto;
      padding: var(--space-8);
      min-height: 100vh;
      position: relative;
    }
    
    .quiz-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: var(--space-8);
      margin-bottom: var(--space-8);
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 24px;
      box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
    }
    
    .header-left h1 {
      color: #06b6d4;
      font-size: var(--text-3xl);
      font-weight: var(--font-extrabold);
      margin-bottom: var(--space-2);
      text-shadow: 0 0 20px rgba(6, 182, 212, 0.5);
    }
    
    .quiz-description {
      color: rgba(255, 255, 255, 0.9);
      font-size: var(--text-base);
      line-height: var(--leading-relaxed);
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
    }
    
    .user-info {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: var(--space-2);
    }
    
    .user-name, .score-display {
      color: var(--color-text-inverse);
      font-weight: var(--font-semibold);
      font-size: var(--text-sm);
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
    }
    
    .progress-section {
      margin-bottom: var(--space-8);
    }
    
    .time-progress, .question-progress {
      margin-bottom: var(--space-6);
    }
    
    .time-label, .progress-label {
      color: var(--color-text-inverse);
      font-weight: var(--font-semibold);
      margin-bottom: var(--space-2);
      font-size: var(--text-sm);
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
    }
    
    .time-display {
      color: #ffeb3b;
      font-size: var(--text-2xl);
      font-weight: var(--font-bold);
      margin-bottom: var(--space-3);
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
    }
    
    .progress-bar {
      width: 100%;
      height: 12px;
      background: rgba(255, 255, 255, 0.2);
      border-radius: var(--radius-sm);
      overflow: hidden;
      box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.2);
    }
    
    .progress-fill {
      height: 100%;
      background: var(--gradient-rainbow);
      border-radius: var(--radius-sm);
      transition: width var(--transition-normal);
      box-shadow: 0 0 10px rgba(255, 107, 107, 0.5);
    }
    
    .question-card {
      padding: var(--space-10);
      margin-bottom: var(--space-8);
      background: rgba(255, 255, 255, 0.98);
      border: 2px solid rgba(255, 255, 255, 0.4);
      border-radius: var(--radius-xl);
      box-shadow: var(--shadow-xl);
      backdrop-filter: blur(20px);
    }
    
    .question-header h2 {
      color: #111827;
      font-size: var(--text-2xl);
      font-weight: var(--font-extrabold);
      margin-bottom: var(--space-8);
      line-height: var(--leading-relaxed);
      text-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    }
    
    .options-container {
      display: grid;
      gap: var(--space-4);
    }
    
    .option-card {
      display: flex;
      align-items: center;
      padding: var(--space-6);
      background: rgba(255, 255, 255, 0.95);
      border: 3px solid rgba(0, 0, 0, 0.1);
      border-radius: var(--radius-xl);
      cursor: pointer;
      transition: all var(--transition-normal);
      position: relative;
      backdrop-filter: blur(10px);
    }
    
    .option-card:hover {
      transform: translateY(-4px) scale(1.02);
      box-shadow: var(--shadow-xl);
      border-color: var(--color-brand-primary);
      background: rgba(255, 255, 255, 1.0);
    }
    
    .option-card.selected {
      background: var(--gradient-primary);
      color: var(--color-text-inverse);
      border-color: var(--color-brand-primary);
      transform: translateY(-4px) scale(1.02);
      box-shadow: var(--shadow-2xl);
    }
    
    .option-card.correct {
      background: var(--gradient-secondary);
      border-color: var(--color-success);
      color: var(--color-text-inverse);
      transform: translateY(-4px) scale(1.02);
      box-shadow: var(--shadow-2xl);
    }
    
    .option-card.incorrect {
      background: var(--gradient-primary);
      border-color: var(--color-error);
      color: var(--color-text-inverse);
      transform: translateY(-4px) scale(1.02);
      box-shadow: var(--shadow-2xl);
    }
    
    .option-number {
      width: 56px;
      height: 56px;
      border-radius: var(--radius-full);
      background: var(--gradient-accent);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: var(--font-bold);
      margin-right: var(--space-6);
      font-size: var(--text-xl);
      color: var(--color-text-inverse);
      transition: all var(--transition-fast);
      box-shadow: var(--shadow-md);
      border: 2px solid rgba(255, 255, 255, 0.3);
    }
    
    .option-card.selected .option-number {
      background: var(--gradient-rainbow);
      color: var(--color-text-inverse);
      transform: scale(1.1);
      box-shadow: var(--shadow-lg);
    }
    
    .option-card.correct .option-number {
      background: var(--gradient-secondary);
      color: var(--color-text-inverse);
      transform: scale(1.1);
      box-shadow: var(--shadow-lg);
    }
    
    .option-card.incorrect .option-number {
      background: var(--gradient-primary);
      color: var(--color-text-inverse);
      transform: scale(1.1);
      box-shadow: var(--shadow-lg);
    }
    
    .option-text {
      flex: 1;
      font-size: var(--text-lg);
      font-weight: var(--font-bold);
      color: #111827;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
    }
    
    .option-indicator {
      font-size: var(--text-xl);
      font-weight: var(--font-bold);
    }
    
    .quiz-navigation {
      display: flex;
      justify-content: space-between;
      gap: var(--space-6);
    }
    
    .nav-btn {
      padding: var(--space-4) var(--space-8);
      border: none;
      border-radius: var(--radius-lg);
      font-weight: var(--font-semibold);
      font-size: var(--text-base);
      cursor: pointer;
      transition: all var(--transition-fast);
      min-width: 180px;
    }
    
    .nav-btn.primary {
      background: var(--gradient-rainbow);
      color: var(--color-text-inverse);
      box-shadow: var(--shadow-lg);
      border: 2px solid rgba(255, 255, 255, 0.3);
    }
    
    .nav-btn.primary:hover:not(:disabled) {
      transform: translateY(-3px) scale(1.05);
      box-shadow: var(--shadow-xl);
    }
    
    .nav-btn.secondary {
      background: rgba(255, 255, 255, 0.9);
      color: var(--color-text-primary);
      border: 2px solid rgba(255, 255, 255, 0.3);
      backdrop-filter: blur(10px);
    }
    
    .nav-btn.secondary:hover:not(:disabled) {
      background: rgba(255, 255, 255, 0.95);
      border-color: var(--color-brand-primary);
      transform: translateY(-3px) scale(1.05);
    }
    
    .nav-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    
    .results-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
    }
    
    .results-modal {
      max-width: 600px;
      width: 90%;
      padding: var(--space-10);
      text-align: center;
      background: rgba(255, 255, 255, 0.98);
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-radius: var(--radius-2xl);
      box-shadow: var(--shadow-2xl);
      backdrop-filter: blur(20px);
    }
    
    .results-header {
      margin-bottom: var(--space-8);
    }
    
    .celebration-icon {
      font-size: 64px;
      margin-bottom: var(--space-4);
    }
    
    .results-header h2 {
      color: #111827;
      font-size: var(--text-3xl);
      font-weight: var(--font-extrabold);
    }
    
    .score-card {
      display: flex;
      align-items: center;
      gap: var(--space-8);
      margin-bottom: var(--space-8);
    }
    
    .score-circle {
      width: 120px;
      height: 120px;
      border-radius: var(--radius-full);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: var(--text-2xl);
      font-weight: var(--font-bold);
      color: var(--color-text-inverse);
    }
    
    .score-circle.success {
      background: var(--gradient-primary);
    }
    
    .score-circle.warning {
      background: linear-gradient(135deg, var(--color-warning) 0%, #fbbf24 100%);
    }
    
    .score-circle.error {
      background: linear-gradient(135deg, var(--color-error) 0%, #f87171 100%);
    }
    
    .score-details h3 {
      color: #111827;
      font-size: var(--text-xl);
      font-weight: var(--font-bold);
      margin-bottom: var(--space-3);
    }
    
    .score-details p {
      color: #374151;
      font-weight: var(--font-medium);
      margin-bottom: var(--space-2);
    }
    
    .result-actions {
      display: flex;
      gap: var(--space-4);
      justify-content: center;
      flex-wrap: wrap;
    }
    
    .action-btn {
      padding: var(--space-3) var(--space-6);
      border: none;
      border-radius: var(--radius-lg);
      font-weight: var(--font-semibold);
      cursor: pointer;
      transition: all var(--transition-fast);
      font-size: var(--text-sm);
    }
    
    .action-btn.primary {
      background: var(--gradient-primary);
      color: var(--color-text-inverse);
    }
    
    .action-btn.secondary {
      background: var(--color-surface);
      color: var(--color-text-primary);
      border: 2px solid var(--color-border);
    }
    
    .action-btn.tertiary {
      background: var(--color-surface-hover);
      color: var(--color-text-secondary);
      border: 2px solid var(--color-border);
    }
    
    .action-btn:hover {
      transform: translateY(-2px);
      box-shadow: var(--shadow-md);
    }
  `]
})
export class QuizTakerComponent implements OnInit, OnDestroy {
  quiz: Quiz | null = null;
  currentQuestion: Question | null = null;
  currentQuestionIndex = 0;
  selectedOption: number | null = null;
  userAnswers: UserAnswerSubmission[] = [];
  timeSpent = 0;
  timeLimit = 0;
  timeProgress = 100;
  showResults = false;
  finalScore = 0;
  correctAnswers = 0;
  timer: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private quizService: QuizService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    const quizId = this.route.snapshot.paramMap.get('id');
    if (quizId) {
      this.loadQuiz(parseInt(quizId));
    }
  }

  ngOnDestroy(): void {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }

  loadQuiz(id: number): void {
    this.quizService.getQuizById(id).subscribe({
      next: (quiz) => {
        this.quiz = quiz;
        this.timeLimit = quiz.timeLimit * 60; // Convert to seconds
        this.startTimer();
        this.loadCurrentQuestion();
      },
      error: (error) => {
        console.error('Error loading quiz:', error);
      }
    });
  }

  loadCurrentQuestion(): void {
    if (this.quiz && this.quiz.questions) {
      this.currentQuestion = this.quiz.questions[this.currentQuestionIndex];
      this.selectedOption = null;
    }
  }

  startTimer(): void {
    this.timer = setInterval(() => {
      this.timeSpent++;
      this.timeProgress = ((this.timeLimit - this.timeSpent) / this.timeLimit) * 100;
      
      if (this.timeSpent >= this.timeLimit) {
        this.finishQuiz();
      }
    }, 1000);
  }

  onOptionSelect(optionId: number | string): void {
    this.selectedOption = Number(optionId);
  }

  nextQuestion(): void {
    if (this.selectedOption && this.currentQuestion) {
      // Save current answer
      this.userAnswers.push({
        questionId: this.currentQuestion.id!,
        selectedOptionId: this.selectedOption,
        timeSpent: 0 // You can implement per-question timing
      });

      if (this.currentQuestionIndex < this.quiz!.totalQuestions - 1) {
        this.currentQuestionIndex++;
        this.loadCurrentQuestion();
      } else {
        this.finishQuiz();
      }
    }
  }

  previousQuestion(): void {
    if (this.currentQuestionIndex > 0) {
      this.currentQuestionIndex--;
      this.loadCurrentQuestion();
    }
  }

  finishQuiz(): void {
    if (this.timer) {
      clearInterval(this.timer);
    }

    const currentUser = this.authService.getCurrentUser();
    if (currentUser && this.quiz) {
      this.quizService.submitQuizAttempt(currentUser.id!, this.quiz.id!, this.userAnswers)
        .subscribe({
          next: (attempt) => {
            this.finalScore = attempt.score;
            this.correctAnswers = attempt.correctAnswers;
            this.showResults = true;
          },
          error: (error) => {
            console.error('Error submitting quiz:', error);
          }
        });
    }
  }

  get questionProgress(): number {
    return ((this.currentQuestionIndex + 1) / this.quiz!.totalQuestions) * 100;
  }

  get progressFormat(): (percent: number) => string {
    return (percent: number) => `${this.currentQuestionIndex + 1}/${this.quiz!.totalQuestions}`;
  }

  get timerFormat(): (percent: number) => string {
    return (percent: number) => {
      const remaining = this.timeLimit - this.timeSpent;
      const minutes = Math.floor(remaining / 60);
      const seconds = remaining % 60;
      return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    };
  }

  getScoreType(): 'success' | 'warning' | 'error' | 'info' {
    if (this.finalScore >= 80) return 'success';
    if (this.finalScore >= 60) return 'warning';
    return 'error';
  }

  getScoreMessage(): string {
    if (this.finalScore >= 80) return 'Excellent!';
    if (this.finalScore >= 60) return 'Good job!';
    return 'Keep practicing!';
  }

  formatTime(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }

  retryQuiz(): void {
    this.showResults = false;
    this.currentQuestionIndex = 0;
    this.selectedOption = null;
    this.userAnswers = [];
    this.timeSpent = 0;
    this.timeProgress = 100;
    this.startTimer();
    this.loadCurrentQuestion();
  }

  goToHistory(): void {
    this.router.navigate(['/history', this.quiz!.id]);
  }

  goHome(): void {
    this.router.navigate(['/']);
  }

  closeResults(): void {
    this.showResults = false;
  }

  getOptionLetter(index: number): string {
    return String.fromCharCode(65 + index);
  }
}
