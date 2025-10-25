import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { QuizService } from '../../services/quiz.service';
import { AuthService } from '../../services/auth.service';
import { Quiz } from '../../models/quiz.model';

@Component({
  selector: 'app-quiz-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    NzCardModule,
    NzButtonModule,
    NzTagModule,
    NzIconModule
  ],
  template: `
    <div class="quiz-dashboard">
      <!-- Header Section -->
      <div class="dashboard-header glass-card">
        <div class="header-content">
          <div class="welcome-section">
            <h1 *ngIf="isLoggedIn()">Welcome back to QuizMaster! 🧠</h1>
            <h1 *ngIf="!isLoggedIn()">Welcome to QuizMaster! 🧠</h1>
            <p *ngIf="isLoggedIn()">Ready for another challenge? Let's test your knowledge!</p>
            <p *ngIf="!isLoggedIn()">Challenge yourself with our interactive quizzes and track your progress</p>
          </div>
          <div class="stats-section">
            <div class="stat-card">
              <div class="stat-icon">📊</div>
              <div class="stat-info">
                <span class="stat-number">{{ totalQuizzes }}</span>
                <span class="stat-label">Available Quizzes</span>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon">🏆</div>
              <div class="stat-info">
                <span class="stat-number">{{ userStats?.totalAttempts || 0 }}</span>
                <span class="stat-label">Your Attempts</span>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon">⭐</div>
              <div class="stat-info">
                <span class="stat-number">{{ userStats?.averageScore || 0 }}%</span>
                <span class="stat-label">Average Score</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="quick-actions">
        <button class="action-btn primary" routerLink="/history">
          📈 View My History
        </button>
        <button class="action-btn secondary" routerLink="/leaderboard">
          🏆 Leaderboard
        </button>
        <button class="action-btn tertiary" (click)="refreshQuizzes()">
          🔄 Refresh
        </button>
      </div>

      <!-- Quiz Grid -->
      <div class="quiz-section">
        <!-- Login Prompt for Non-logged-in Users -->
        <div *ngIf="!isLoggedIn()" class="login-prompt glass-card">
          <div class="login-prompt-content">
            <div class="login-icon">🔐</div>
            <h3>Login Required</h3>
            <p>Please log in to take quizzes and track your progress</p>
            <button nz-button nzType="primary" routerLink="/login" class="login-prompt-btn">
              <span class="btn-icon">🔑</span>
              Login Now
            </button>
          </div>
        </div>

        <h2 class="section-title">
          <span class="title-icon">🎯</span>
          Available Quizzes
        </h2>
        
        <div class="quiz-grid" *ngIf="quizzes.length > 0">
          <div 
            *ngFor="let quiz of quizzes; let i = index" 
            class="quiz-card glass-card fade-in"
            [style.animation-delay]="(i * 0.1) + 's'"
          >
            <div class="quiz-header">
              <div class="quiz-icon">🧠</div>
              <div class="quiz-title-section">
                <h3>{{ quiz.title }}</h3>
                <p class="quiz-description">{{ quiz.description }}</p>
              </div>
              <div class="quiz-difficulty" [class]="getDifficultyClass(quiz)">
                {{ getDifficultyText(quiz) }}
              </div>
            </div>

            <div class="quiz-stats">
              <div class="stat-item">
                <span class="stat-icon">❓</span>
                <span class="stat-text">{{ quiz.totalQuestions }} Questions</span>
              </div>
              <div class="stat-item">
                <span class="stat-icon">⏱️</span>
                <span class="stat-text">{{ quiz.timeLimit }} minutes</span>
              </div>
              <div class="stat-item">
                <span class="stat-icon">📅</span>
                <span class="stat-text">{{ formatDate(quiz.createdAt!) }}</span>
              </div>
            </div>

            <div class="quiz-progress" *ngIf="getQuizProgress(quiz.id!)">
              <div class="progress-label">Your Best Score</div>
              <div class="progress-bar">
                <div class="progress-fill" [style.width.%]="getQuizProgress(quiz.id!)"></div>
              </div>
              <div class="progress-text">{{ getQuizProgress(quiz.id!) }}%</div>
            </div>

            <div class="quiz-actions">
              <button 
                *ngIf="isLoggedIn()"
                class="quiz-btn primary" 
                [routerLink]="['/quiz', quiz.id]"
                [disabled]="loading"
              >
                <span class="btn-icon">🚀</span>
                Start Quiz
              </button>
              <button 
                *ngIf="!isLoggedIn()"
                class="quiz-btn login-required" 
                routerLink="/login"
              >
                <span class="btn-icon">🔐</span>
                Login to Start
              </button>
              <button 
                class="quiz-btn secondary" 
                [routerLink]="['/history', quiz.id]"
              >
                <span class="btn-icon">📊</span>
                View History
              </button>
            </div>

            <div class="quiz-footer">
              <div class="quiz-tags">
                <span class="tag">General Knowledge</span>
                <span class="tag">Interactive</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Loading State -->
        <div class="loading-state" *ngIf="loading">
          <div class="loading-spinner"></div>
          <p>Loading quizzes...</p>
        </div>

        <!-- Empty State -->
        <div class="empty-state" *ngIf="!loading && quizzes.length === 0">
          <div class="empty-icon">📚</div>
          <h3>No Quizzes Available</h3>
          <p>Check back later for new quizzes!</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .quiz-dashboard {
      min-height: 100vh;
      padding: var(--space-8);
      position: relative;
    }
    
    .dashboard-header {
      padding: var(--space-10);
      margin-bottom: var(--space-10);
      text-align: center;
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 24px;
      box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
    }
    
    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: var(--space-8);
      max-width: 1200px;
      margin: 0 auto;
    }
    
    .welcome-section h1 {
      color: white;
      font-size: var(--text-4xl);
      font-weight: var(--font-extrabold);
      margin-bottom: var(--space-3);
      text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
    }
    
    .welcome-section p {
      color: rgba(255, 255, 255, 0.8);
      font-size: var(--text-lg);
      font-weight: var(--font-semibold);
    }
    
    .stats-section {
      display: flex;
      gap: var(--space-6);
      flex-wrap: wrap;
    }
    
    .stat-card {
      display: flex;
      align-items: center;
      gap: var(--space-4);
      background: rgba(255, 255, 255, 0.08);
      backdrop-filter: blur(15px);
      -webkit-backdrop-filter: blur(15px);
      padding: var(--space-6);
      border-radius: var(--radius-xl);
      border: 1px solid rgba(255, 255, 255, 0.15);
      box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
      transition: all var(--transition-normal);
      min-width: 200px;
    }
    
    .stat-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 12px 40px 0 rgba(31, 38, 135, 0.5);
      border-color: rgba(99, 102, 241, 0.5);
      background: rgba(255, 255, 255, 0.12);
    }
    
    .stat-icon {
      font-size: var(--text-3xl);
      filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
    }
    
    .stat-info {
      display: flex;
      flex-direction: column;
      gap: var(--space-1);
    }
    
    .stat-number {
      color: white;
      font-size: var(--text-3xl);
      font-weight: var(--font-extrabold);
      line-height: var(--leading-tight);
    }
    
    .stat-label {
      color: rgba(255, 255, 255, 0.7);
      font-size: var(--text-sm);
      font-weight: var(--font-bold);
    }
    
    .quick-actions {
      display: flex;
      gap: var(--space-4);
      margin-bottom: var(--space-10);
      flex-wrap: wrap;
      justify-content: center;
    }
    
    .action-btn {
      padding: var(--space-4) var(--space-8);
      border: none;
      border-radius: var(--radius-lg);
      font-weight: var(--font-semibold);
      font-size: var(--text-base);
      cursor: pointer;
      transition: all var(--transition-normal);
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: var(--space-3);
      position: relative;
      overflow: hidden;
    }
    
    .action-btn.primary {
      background: var(--gradient-primary);
      color: var(--color-text-inverse);
      box-shadow: var(--shadow-sm);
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
      transform: translateY(-3px);
      box-shadow: var(--shadow-md);
    }
    
    .action-btn.primary:hover {
      box-shadow: var(--shadow-lg);
    }
    
    .action-btn.secondary:hover {
      border-color: var(--color-brand-primary);
      background: var(--color-surface-hover);
    }
    
    .action-btn.tertiary:hover {
      border-color: var(--color-brand-secondary);
      background: var(--color-surface);
      color: var(--color-text-primary);
    }
    
    .quiz-section {
      margin-bottom: var(--space-10);
      max-width: 1200px;
      margin-left: auto;
      margin-right: auto;
    }
    
    .section-title {
      color: #06b6d4;
      font-size: var(--text-3xl);
      font-weight: var(--font-extrabold);
      margin-bottom: var(--space-6);
      display: flex;
      align-items: center;
      gap: var(--space-3);
      text-shadow: 0 0 20px rgba(6, 182, 212, 0.5);
    }
    
    .title-icon {
      font-size: var(--text-4xl);
      filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
    }
    
    .login-prompt {
      margin-bottom: var(--space-10);
      text-align: center;
      padding: var(--space-12);
      background: var(--color-surface);
      border-radius: var(--radius-2xl);
      border: 1px solid var(--color-border);
      box-shadow: var(--shadow-lg);
    }
    
    .login-prompt-content {
      max-width: 480px;
      margin: 0 auto;
    }
    
    .login-icon {
      font-size: 64px;
      margin-bottom: var(--space-6);
      filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1));
    }
    
    .login-prompt h3 {
      color: var(--color-text-primary);
      font-size: var(--text-3xl);
      font-weight: var(--font-bold);
      margin-bottom: var(--space-4);
    }
    
    .login-prompt p {
      color: var(--color-text-secondary);
      font-size: var(--text-lg);
      margin-bottom: var(--space-8);
      line-height: var(--leading-relaxed);
    }
    
    .login-prompt-btn {
      background: var(--gradient-primary) !important;
      border: none !important;
      color: var(--color-text-inverse) !important;
      padding: var(--space-4) var(--space-10) !important;
      border-radius: var(--radius-lg) !important;
      font-weight: var(--font-bold) !important;
      font-size: var(--text-lg) !important;
      transition: all var(--transition-normal) !important;
      display: inline-flex;
      align-items: center;
      gap: var(--space-3);
      box-shadow: var(--shadow-sm) !important;
    }
    
    .login-prompt-btn:hover {
      transform: translateY(-3px);
      box-shadow: var(--shadow-lg) !important;
    }
    
    .quiz-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
      gap: var(--space-8);
    }
    
    .quiz-card {
      padding: var(--space-8);
      transition: all var(--transition-normal);
      position: relative;
      overflow: hidden;
      background: rgba(255, 255, 255, 0.98);
      border: 2px solid rgba(255, 255, 255, 0.4);
      border-radius: var(--radius-xl);
      box-shadow: var(--shadow-lg);
      backdrop-filter: blur(15px);
    }
    
    .quiz-card:hover {
      transform: translateY(-12px) scale(1.05);
      box-shadow: var(--shadow-2xl);
      border-color: var(--color-brand-primary);
      background: rgba(255, 255, 255, 1.0);
    }
    
    .quiz-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: var(--gradient-primary);
      transform: scaleX(0);
      transition: transform var(--transition-normal);
    }
    
    .quiz-card:hover::before {
      transform: scaleX(1);
    }
    
    .quiz-header {
      display: flex;
      align-items: flex-start;
      gap: var(--space-6);
      margin-bottom: var(--space-6);
    }
    
    .quiz-icon {
      font-size: 40px;
      flex-shrink: 0;
      filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1));
    }
    
    .quiz-title-section {
      flex: 1;
    }
    
    .quiz-title-section h3 {
      color: #111827;
      font-size: var(--text-2xl);
      font-weight: var(--font-extrabold);
      margin-bottom: var(--space-3);
      line-height: var(--leading-tight);
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
    }
    
    .quiz-description {
      color: #374151;
      font-size: var(--text-base);
      font-weight: var(--font-medium);
      line-height: var(--leading-relaxed);
    }
    
    .quiz-difficulty {
      padding: var(--space-2) var(--space-4);
      border-radius: var(--radius-full);
      font-size: var(--text-xs);
      font-weight: var(--font-bold);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      box-shadow: var(--shadow-xs);
    }
    
    .quiz-difficulty.easy {
      background: var(--gradient-primary);
      color: var(--color-text-inverse);
    }
    
    .quiz-difficulty.medium {
      background: linear-gradient(135deg, var(--color-warning) 0%, #fbbf24 100%);
      color: var(--color-text-inverse);
    }
    
    .quiz-difficulty.hard {
      background: linear-gradient(135deg, var(--color-error) 0%, #f87171 100%);
      color: var(--color-text-inverse);
    }
    
    .quiz-stats {
      display: flex;
      justify-content: space-between;
      margin-bottom: var(--space-6);
      flex-wrap: wrap;
      gap: var(--space-4);
    }
    
    .stat-item {
      display: flex;
      align-items: center;
      gap: var(--space-3);
      color: #1f2937;
      font-size: var(--text-sm);
      font-weight: var(--font-semibold);
    }
    
    .stat-icon {
      font-size: var(--text-lg);
      filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
    }
    
    .quiz-progress {
      margin-bottom: var(--space-6);
      padding: var(--space-4);
      background: var(--color-surface-hover);
      border-radius: var(--radius-lg);
      border: 1px solid var(--color-border);
    }
    
    .progress-label {
      color: var(--color-text-secondary);
      font-size: var(--text-sm);
      font-weight: var(--font-semibold);
      margin-bottom: var(--space-2);
    }
    
    .progress-bar {
      width: 100%;
      height: 8px;
      background: var(--color-surface-active);
      border-radius: var(--radius-sm);
      overflow: hidden;
      box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.1);
    }
    
    .progress-fill {
      height: 100%;
      background: var(--gradient-primary);
      border-radius: var(--radius-sm);
      transition: width var(--transition-normal);
      position: relative;
    }
    
    .progress-fill::after {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
      animation: shimmer 2s infinite;
    }
    
    .progress-text {
      color: var(--color-brand-primary);
      font-size: var(--text-sm);
      font-weight: var(--font-bold);
      margin-top: var(--space-2);
    }
    
    .quiz-actions {
      display: flex;
      gap: var(--space-4);
      margin-bottom: var(--space-6);
    }
    
    .quiz-btn {
      flex: 1;
      padding: var(--space-4) var(--space-6);
      border: none;
      border-radius: var(--radius-lg);
      font-weight: var(--font-extrabold);
      font-size: var(--text-base);
      cursor: pointer;
      transition: all var(--transition-normal);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: var(--space-3);
      text-decoration: none;
      position: relative;
      overflow: hidden;
    }
    
    .quiz-btn.primary {
      background: var(--gradient-rainbow);
      color: var(--color-text-inverse);
      box-shadow: var(--shadow-lg);
      border: 2px solid rgba(255, 255, 255, 0.3);
    }
    
    .quiz-btn.secondary {
      background: rgba(255, 255, 255, 0.9);
      color: var(--color-text-primary);
      border: 2px solid rgba(255, 255, 255, 0.3);
      backdrop-filter: blur(10px);
    }
    
    .quiz-btn.login-required {
      background: var(--gradient-primary);
      color: var(--color-text-inverse);
      box-shadow: var(--shadow-lg);
      border: 2px solid rgba(255, 255, 255, 0.3);
    }
    
    .quiz-btn.login-required:hover {
      transform: translateY(-3px);
      box-shadow: var(--shadow-lg);
    }
    
    .quiz-btn:hover:not(:disabled) {
      transform: translateY(-4px) scale(1.05);
      box-shadow: var(--shadow-xl);
    }
    
    .quiz-btn.primary:hover {
      box-shadow: var(--shadow-2xl);
    }
    
    .quiz-btn.secondary:hover {
      border-color: var(--color-brand-primary);
      background: rgba(255, 255, 255, 0.95);
    }
    
    .quiz-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
      transform: none !important;
    }
    
    .btn-icon {
      font-size: var(--text-lg);
      filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
    }
    
    .quiz-footer {
      border-top: 1px solid var(--color-border);
      padding-top: var(--space-6);
    }
    
    .quiz-tags {
      display: flex;
      gap: var(--space-3);
      flex-wrap: wrap;
    }
    
    .tag {
      background: var(--color-brand-primary-light);
      color: var(--color-brand-primary);
      padding: var(--space-2) var(--space-3);
      border-radius: var(--radius-full);
      font-size: var(--text-xs);
      font-weight: var(--font-semibold);
      border: 1px solid var(--color-brand-primary);
      transition: all var(--transition-fast);
    }
    
    .tag:hover {
      background: var(--color-brand-primary);
      color: var(--color-text-inverse);
      transform: translateY(-1px);
    }
    
    .loading-state, .empty-state {
      text-align: center;
      padding: var(--space-20) var(--space-6);
      color: var(--color-text-primary);
    }
    
    .loading-spinner {
      width: 48px;
      height: 48px;
      border: 4px solid var(--color-border);
      border-top: 4px solid var(--color-brand-primary);
      border-radius: var(--radius-full);
      animation: spin 1s linear infinite;
      margin: 0 auto var(--space-6);
    }
    
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    
    .empty-icon {
      font-size: 64px;
      margin-bottom: var(--space-6);
      filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1));
    }
    
    .empty-state h3 {
      font-size: var(--text-3xl);
      font-weight: var(--font-bold);
      margin-bottom: var(--space-3);
      color: var(--color-text-primary);
    }
    
    .empty-state p {
      color: var(--color-text-secondary);
      font-size: var(--text-base);
    }
    
    @media (max-width: 768px) {
      .quiz-dashboard {
        padding: var(--space-4);
      }
      
      .dashboard-header {
        padding: var(--space-6);
      }
      
      .header-content {
        flex-direction: column;
        text-align: center;
      }
      
      .stats-section {
        justify-content: center;
      }
      
      .quiz-grid {
        grid-template-columns: 1fr;
        gap: var(--space-6);
      }
      
      .quiz-actions {
        flex-direction: column;
      }
    }
  `]
})
export class QuizListComponent implements OnInit {
  quizzes: Quiz[] = [];
  loading = false;
  userStats: any = null;
  totalQuizzes = 0;

  constructor(
    private quizService: QuizService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.loadQuizzes();
    this.loadUserStats();
  }

  isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  loadQuizzes(): void {
    this.loading = true;
    console.log('Loading quizzes...');
    this.quizService.getAllQuizzes().subscribe({
      next: (quizzes) => {
        console.log('Quizzes loaded:', quizzes);
        this.quizzes = quizzes;
        this.totalQuizzes = quizzes.length;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading quizzes:', error);
        this.loading = false;
      }
    });
  }

  refreshQuizzes(): void {
    this.loadQuizzes();
  }

  loadUserStats(): void {
    // Mock user stats - in real app, this would come from API
    this.userStats = {
      totalAttempts: 12,
      averageScore: 78,
      bestScore: 95
    };
  }

  getDifficultyClass(quiz: Quiz): string {
    if (quiz.timeLimit <= 5) return 'easy';
    if (quiz.timeLimit <= 10) return 'medium';
    return 'hard';
  }

  getDifficultyText(quiz: Quiz): string {
    if (quiz.timeLimit <= 5) return 'Easy';
    if (quiz.timeLimit <= 10) return 'Medium';
    return 'Hard';
  }

  getQuizProgress(quizId: number): number {
    // Mock progress - in real app, this would come from user's quiz history
    return Math.floor(Math.random() * 100);
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString();
  }
}
