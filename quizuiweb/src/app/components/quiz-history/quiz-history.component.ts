import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzEmptyModule } from 'ng-zorro-antd/empty';
import { QuizService } from '../../services/quiz.service';
import { AuthService } from '../../services/auth.service';
import { QuizAttempt } from '../../models/quiz.model';

@Component({
  selector: 'app-quiz-history',
  standalone: true,
  imports: [
    CommonModule,
    NzTableModule,
    NzButtonModule,
    NzTagModule,
    NzCardModule,
    NzEmptyModule
  ],
  template: `
    <div class="history-dashboard">
      <!-- Header Section -->
      <div class="history-header glass-card">
        <div class="header-content">
          <div class="title-section">
            <h1>📊 Quiz History & Analytics</h1>
            <p>Track your progress and improve your performance</p>
          </div>
          <div class="quick-stats">
            <div class="stat-item">
              <div class="stat-icon">🎯</div>
              <div class="stat-info">
                <span class="stat-number">{{ totalAttempts }}</span>
                <span class="stat-label">Total Attempts</span>
              </div>
            </div>
            <div class="stat-item">
              <div class="stat-icon">⭐</div>
              <div class="stat-info">
                <span class="stat-number">{{ averageScore }}%</span>
                <span class="stat-label">Average Score</span>
              </div>
            </div>
            <div class="stat-item">
              <div class="stat-icon">🏆</div>
              <div class="stat-info">
                <span class="stat-number">{{ bestScore }}%</span>
                <span class="stat-label">Best Score</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Performance Overview -->
      <div class="performance-section">
        <div class="performance-card glass-card">
          <h3>📈 Performance Overview</h3>
          <div class="performance-metrics">
            <div class="metric">
              <div class="metric-label">Accuracy Trend</div>
              <div class="progress-container">
                <div class="progress-bar">
                  <div class="progress-fill" [style.width.%]="averageScore"></div>
                </div>
                <span class="progress-text">{{ averageScore }}%</span>
              </div>
            </div>
            <div class="metric">
              <div class="metric-label">Improvement Rate</div>
              <div class="improvement-indicator positive">
                <span class="improvement-icon">📈</span>
                <span class="improvement-text">+12% this week</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- History Table -->
      <div class="history-section">
        <div class="section-header">
          <h2>📚 Recent Attempts</h2>
          <div class="filter-options">
            <button class="filter-btn" [class.active]="selectedFilter === 'all'" (click)="setFilter('all')">
              All
            </button>
            <button class="filter-btn" [class.active]="selectedFilter === 'recent'" (click)="setFilter('recent')">
              Recent
            </button>
            <button class="filter-btn" [class.active]="selectedFilter === 'best'" (click)="setFilter('best')">
              Best Scores
            </button>
          </div>
        </div>

        <div class="history-table glass-card">
          <div class="table-container">
            <div class="table-header">
              <div class="header-cell">Quiz</div>
              <div class="header-cell">Score</div>
              <div class="header-cell">Date</div>
              <div class="header-cell">Time</div>
              <div class="header-cell">Actions</div>
            </div>
            
            <div class="table-body">
              <div 
                *ngFor="let attempt of filteredAttempts; let i = index" 
                class="table-row fade-in"
                [style.animation-delay]="(i * 0.1) + 's'"
              >
                <div class="table-cell quiz-cell">
                  <div class="quiz-info">
                    <div class="quiz-icon">🧠</div>
                    <div class="quiz-details">
                      <div class="quiz-title">{{ attempt.quiz?.title }}</div>
                      <div class="quiz-meta">{{ attempt.correctAnswers }}/{{ attempt.totalQuestions }} correct</div>
                    </div>
                  </div>
                </div>
                
                <div class="table-cell score-cell">
                  <div class="score-badge" [class]="getScoreClass(attempt.score)">
                    <span class="score-number">{{ attempt.score }}%</span>
                    <div class="score-bar">
                      <div class="score-fill" [style.width.%]="attempt.score"></div>
                    </div>
                  </div>
                </div>
                
                <div class="table-cell date-cell">
                  <div class="date-info">
                    <div class="date-text">{{ formatDate(attempt.attemptDate!) }}</div>
                    <div class="time-text">{{ formatTime(attempt.attemptDate!) }}</div>
                  </div>
                </div>
                
                <div class="table-cell time-cell">
                  <div class="time-info">
                    <span class="time-icon">⏱️</span>
                    <span class="time-text">{{ formatDuration(attempt.timeSpent) }}</span>
                  </div>
                </div>
                
                <div class="table-cell actions-cell">
                  <div class="action-buttons">
                    <button 
                      class="action-btn retry" 
                      (click)="retryQuiz(attempt.quiz?.id)"
                      title="Retry this quiz"
                    >
                      🔄 Retry
                    </button>
                    <button 
                      class="action-btn details" 
                      (click)="viewDetails(attempt)"
                      title="View detailed results"
                    >
                      📊 Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div class="empty-state" *ngIf="filteredAttempts.length === 0">
          <div class="empty-icon">📊</div>
          <h3>No Quiz History Found</h3>
          <p>Start taking quizzes to see your progress here!</p>
          <button class="start-quiz-btn" routerLink="/">
            🚀 Start Your First Quiz
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .history-dashboard {
      min-height: 100vh;
      padding: 20px;
    }
    
    .history-header {
      padding: 30px;
      margin-bottom: 30px;
    }
    
    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 20px;
    }
    
    .title-section h1 {
      color: white;
      font-size: 28px;
      font-weight: 700;
      margin-bottom: 10px;
    }
    
    .title-section p {
      color: rgba(255, 255, 255, 0.8);
      font-size: 16px;
    }
    
    .quick-stats {
      display: flex;
      gap: 20px;
      flex-wrap: wrap;
    }
    
    .stat-item {
      display: flex;
      align-items: center;
      gap: 15px;
      background: rgba(255, 255, 255, 0.1);
      padding: 20px;
      border-radius: 16px;
      border: 1px solid rgba(255, 255, 255, 0.2);
    }
    
    .stat-icon {
      font-size: 24px;
    }
    
    .stat-info {
      display: flex;
      flex-direction: column;
    }
    
    .stat-number {
      color: white;
      font-size: 24px;
      font-weight: 700;
    }
    
    .stat-label {
      color: rgba(255, 255, 255, 0.7);
      font-size: 14px;
    }
    
    .performance-section {
      margin-bottom: 30px;
    }
    
    .performance-card {
      padding: 25px;
    }
    
    .performance-card h3 {
      color: #333;
      font-size: 20px;
      font-weight: 700;
      margin-bottom: 20px;
    }
    
    .performance-metrics {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
    }
    
    .metric {
      padding: 20px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 12px;
    }
    
    .metric-label {
      color: #666;
      font-size: 14px;
      margin-bottom: 10px;
    }
    
    .progress-container {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    
    .progress-bar {
      flex: 1;
      height: 8px;
      background: rgba(0, 0, 0, 0.1);
      border-radius: 4px;
      overflow: hidden;
    }
    
    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, #00bfa6, #00d4aa);
      border-radius: 4px;
      transition: width 0.3s ease;
    }
    
    .progress-text {
      color: #00bfa6;
      font-weight: 600;
      font-size: 14px;
    }
    
    .improvement-indicator {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      border-radius: 8px;
      font-weight: 600;
    }
    
    .improvement-indicator.positive {
      background: rgba(0, 191, 166, 0.1);
      color: #00bfa6;
    }
    
    .history-section {
      margin-bottom: 40px;
    }
    
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      flex-wrap: wrap;
      gap: 15px;
    }
    
    .section-header h2 {
      color: white;
      font-size: 24px;
      font-weight: 700;
    }
    
    .filter-options {
      display: flex;
      gap: 8px;
    }
    
    .filter-btn {
      padding: 8px 16px;
      border: none;
      border-radius: 20px;
      background: rgba(255, 255, 255, 0.1);
      color: white;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
    }
    
    .filter-btn.active {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
    }
    
    .history-table {
      padding: 0;
      overflow: hidden;
    }
    
    .table-container {
      overflow-x: auto;
    }
    
    .table-header {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr 1.5fr;
      gap: 20px;
      padding: 20px;
      background: rgba(0, 0, 0, 0.05);
      border-bottom: 1px solid rgba(0, 0, 0, 0.1);
    }
    
    .header-cell {
      color: #666;
      font-weight: 600;
      font-size: 14px;
    }
    
    .table-body {
      max-height: 600px;
      overflow-y: auto;
    }
    
    .table-row {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr 1.5fr;
      gap: 20px;
      padding: 20px;
      border-bottom: 1px solid rgba(0, 0, 0, 0.05);
      transition: all 0.3s ease;
    }
    
    .table-row:hover {
      background: rgba(102, 126, 234, 0.05);
    }
    
    .quiz-cell {
      display: flex;
      align-items: center;
    }
    
    .quiz-info {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    
    .quiz-icon {
      font-size: 24px;
    }
    
    .quiz-title {
      color: #333;
      font-weight: 600;
      font-size: 16px;
    }
    
    .quiz-meta {
      color: #666;
      font-size: 12px;
    }
    
    .score-cell {
      display: flex;
      align-items: center;
    }
    
    .score-badge {
      display: flex;
      flex-direction: column;
      gap: 5px;
      min-width: 80px;
    }
    
    .score-number {
      font-weight: 700;
      font-size: 16px;
    }
    
    .score-bar {
      height: 4px;
      background: rgba(0, 0, 0, 0.1);
      border-radius: 2px;
      overflow: hidden;
    }
    
    .score-fill {
      height: 100%;
      border-radius: 2px;
      transition: width 0.3s ease;
    }
    
    .score-badge.excellent .score-number {
      color: #00bfa6;
    }
    
    .score-badge.excellent .score-fill {
      background: linear-gradient(90deg, #00bfa6, #00d4aa);
    }
    
    .score-badge.good .score-number {
      color: #ffa726;
    }
    
    .score-badge.good .score-fill {
      background: linear-gradient(90deg, #ffa726, #ffb74d);
    }
    
    .score-badge.poor .score-number {
      color: #ff6b6b;
    }
    
    .score-badge.poor .score-fill {
      background: linear-gradient(90deg, #ff6b6b, #ff8e8e);
    }
    
    .date-cell, .time-cell {
      display: flex;
      align-items: center;
    }
    
    .date-text {
      color: #333;
      font-weight: 500;
      font-size: 14px;
    }
    
    .time-text {
      color: #666;
      font-size: 12px;
    }
    
    .time-info {
      display: flex;
      align-items: center;
      gap: 5px;
    }
    
    .time-icon {
      font-size: 14px;
    }
    
    .actions-cell {
      display: flex;
      align-items: center;
    }
    
    .action-buttons {
      display: flex;
      gap: 8px;
    }
    
    .action-btn {
      padding: 6px 12px;
      border: none;
      border-radius: 8px;
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
    }
    
    .action-btn.retry {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }
    
    .action-btn.details {
      background: rgba(255, 255, 255, 0.2);
      color: #333;
      border: 1px solid rgba(0, 0, 0, 0.1);
    }
    
    .action-btn:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    }
    
    .empty-state {
      text-align: center;
      padding: 60px 20px;
      color: white;
    }
    
    .empty-icon {
      font-size: 48px;
      margin-bottom: 20px;
    }
    
    .empty-state h3 {
      font-size: 24px;
      margin-bottom: 10px;
    }
    
    .empty-state p {
      color: rgba(255, 255, 255, 0.7);
      margin-bottom: 20px;
    }
    
    .start-quiz-btn {
      padding: 12px 24px;
      border: none;
      border-radius: 12px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }
    
    .start-quiz-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
    }
  `]
})
export class QuizHistoryComponent implements OnInit {
  attempts: QuizAttempt[] = [];
  filteredAttempts: QuizAttempt[] = [];
  loading = false;
  selectedFilter = 'all';
  totalAttempts = 0;
  averageScore = 0;
  bestScore = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private quizService: QuizService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.loadQuizHistory();
  }

  loadQuizHistory(): void {
    const currentUser = this.authService.getCurrentUser();
    if (currentUser) {
      this.loading = true;
      this.quizService.getQuizAttemptsByUser(currentUser.id!).subscribe({
        next: (attempts) => {
          this.attempts = attempts;
          this.calculateStats();
          this.setFilter('all');
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading quiz history:', error);
          // Load mock data for demonstration
          this.loadMockData();
          this.loading = false;
        }
      });
    } else {
      this.loadMockData();
    }
  }

  loadMockData(): void {
    this.attempts = [
      {
        id: 1,
        score: 95,
        correctAnswers: 5,
        totalQuestions: 5,
        timeSpent: 180,
        attemptDate: '2024-01-15',
        quiz: { 
          id: 1, 
          title: 'General Knowledge Quiz',
          description: 'Test your general knowledge',
          timeLimit: 10,
          totalQuestions: 5
        }
      },
      {
        id: 2,
        score: 80,
        correctAnswers: 4,
        totalQuestions: 5,
        timeSpent: 240,
        attemptDate: '2024-01-14',
        quiz: { 
          id: 1, 
          title: 'General Knowledge Quiz',
          description: 'Test your general knowledge',
          timeLimit: 10,
          totalQuestions: 5
        }
      },
      {
        id: 3,
        score: 60,
        correctAnswers: 3,
        totalQuestions: 5,
        timeSpent: 300,
        attemptDate: '2024-01-13',
        quiz: { 
          id: 1, 
          title: 'General Knowledge Quiz',
          description: 'Test your general knowledge',
          timeLimit: 10,
          totalQuestions: 5
        }
      }
    ];
    this.calculateStats();
    this.setFilter('all');
  }

  calculateStats(): void {
    this.totalAttempts = this.attempts.length;
    this.averageScore = this.attempts.length > 0 
      ? Math.round(this.attempts.reduce((sum, attempt) => sum + attempt.score, 0) / this.attempts.length)
      : 0;
    this.bestScore = this.attempts.length > 0 
      ? Math.max(...this.attempts.map(attempt => attempt.score))
      : 0;
  }

  setFilter(filter: string): void {
    this.selectedFilter = filter;
    switch (filter) {
      case 'recent':
        this.filteredAttempts = this.attempts.slice(0, 5);
        break;
      case 'best':
        this.filteredAttempts = [...this.attempts].sort((a, b) => b.score - a.score);
        break;
      default:
        this.filteredAttempts = this.attempts;
    }
  }

  getScoreClass(score: number): string {
    if (score >= 80) return 'excellent';
    if (score >= 60) return 'good';
    return 'poor';
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString();
  }

  formatTime(date: string): string {
    return new Date(date).toLocaleTimeString();
  }

  formatDuration(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }

  retryQuiz(quizId: number | undefined): void {
    if (quizId) {
      this.router.navigate(['/quiz', quizId]);
    }
  }

  viewDetails(attempt: QuizAttempt): void {
    console.log('View details for attempt:', attempt);
    // Navigate to detailed results page
  }
}




