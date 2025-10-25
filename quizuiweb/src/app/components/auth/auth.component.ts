import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzAlertModule } from 'ng-zorro-antd/alert';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/quiz.model';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NzFormModule,
    NzInputModule,
    NzButtonModule,
    NzCardModule,
    NzAlertModule
  ],
  template: `
    <div class="auth-container">
      <div class="auth-card glass-card fade-in">
        <div class="auth-header">
          <div class="app-logo">
            <div class="logo-icon">🧠</div>
            <h1>QuizMaster</h1>
          </div>
        </div>

        <div class="auth-tabs">
          <div class="tab-buttons">
            <button 
              class="tab-btn"
              [class.active]="selectedTab === 0"
              (click)="selectedTab = 0"
            >
              Sign Up
            </button>
            <button 
              class="tab-btn"
              [class.active]="selectedTab === 1"
              (click)="selectedTab = 1"
            >
              Login
            </button>
          </div>

          <div *ngIf="selectedTab === 0" class="tab-content slide-in">
            <h2>Create Your Account</h2>
            <form [formGroup]="signupForm" (ngSubmit)="onSignUp()">
              <div class="form-group">
                <label>Name</label>
                <input 
                  class="modern-input" 
                  formControlName="name" 
                  placeholder="Enter your name"
                  type="text"
                />
              </div>

              <div class="form-group">
                <label>Email</label>
                <input 
                  class="modern-input" 
                  formControlName="email" 
                  placeholder="Enter your email"
                  type="email"
                />
              </div>

              <div class="form-group">
                <label>Password</label>
                <input 
                  class="modern-input" 
                  type="password" 
                  formControlName="password" 
                  placeholder="Enter your password"
                />
              </div>

              <button 
                class="modern-btn full-width" 
                [disabled]="loading"
                type="submit"
              >
                <span *ngIf="!loading">Sign Up</span>
                <span *ngIf="loading">Creating Account...</span>
              </button>
              

            </form>
          </div>

          <div *ngIf="selectedTab === 1" class="tab-content slide-in">
            <h2>Welcome Back</h2>
            <form [formGroup]="loginForm" (ngSubmit)="onLogin()">
              <div class="form-group">
                <label>Email</label>
                <input 
                  class="modern-input" 
                  formControlName="email" 
                  placeholder="Enter your email"
                  type="email"
                />
              </div>

              <div class="form-group">
                <label>Password</label>
                <input 
                  class="modern-input" 
                  type="password" 
                  formControlName="password" 
                  placeholder="Enter your password"
                />
              </div>

              <button 
                class="modern-btn full-width" 
                [disabled]="loading"
                type="submit"
              >
                <span *ngIf="!loading">Login</span>
                <span *ngIf="loading">Signing In...</span>
              </button>
              

            </form>
          </div>
        </div>

        <div class="auth-footer">
          <p *ngIf="selectedTab === 0">
            Already have an account? 
            <a (click)="selectedTab = 1" class="auth-link">Login</a>
          </p>
          <p *ngIf="selectedTab === 1">
            Don't have an account? 
            <a (click)="selectedTab = 0" class="auth-link">Sign up</a>
          </p>
        </div>

        <div *ngIf="errorMessage" class="error-message">
          <div class="error-icon">⚠️</div>
          <span>{{ errorMessage }}</span>
        </div>
        
        <!-- Quick Demo Login -->
        <div class="demo-login">
          <h4>🚀 Quick Demo Access</h4>
          <div class="demo-buttons">
            <button class="demo-btn admin-btn" (click)="testAdminLogin()">
              <span class="btn-icon">👑</span>
              Admin Demo
            </button>
            <button class="demo-btn user-btn" (click)="testUserLogin()">
              <span class="btn-icon">👤</span>
              User Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .auth-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      padding: var(--space-8);
      position: relative;
    }
    
    .auth-card {
      width: 100%;
      max-width: 480px;
      padding: var(--space-12);
      text-align: center;
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 24px;
      box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
      position: relative;
      z-index: 1;
    }
    
    .auth-header {
      margin-bottom: var(--space-10);
    }
    
    .app-logo {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: var(--space-4);
      margin-bottom: var(--space-6);
    }
    
    .logo-icon {
      font-size: 40px;
      filter: drop-shadow(0 4px 8px rgba(99, 102, 241, 0.3));
      animation: pulse 2s ease-in-out infinite;
    }
    
    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.05); }
    }
    
    .app-logo h1 {
      font-size: var(--text-4xl);
      font-weight: var(--font-bold);
      background: linear-gradient(135deg, #6366f1, #8b5cf6, #06b6d4);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      text-shadow: 0 0 30px rgba(99, 102, 241, 0.5);
    }
    
    .tab-buttons {
      display: flex;
      background: rgba(255, 255, 255, 0.03);
      border-radius: 16px;
      padding: 4px;
      margin-bottom: var(--space-10);
      border: 1px solid rgba(255, 255, 255, 0.08);
      backdrop-filter: blur(10px);
    }
    
    .tab-btn {
      flex: 1;
      padding: var(--space-4) var(--space-6);
      border: none;
      background: transparent;
      color: rgba(255, 255, 255, 0.7);
      font-weight: var(--font-bold);
      font-size: var(--text-base);
      border-radius: 12px;
      cursor: pointer;
      transition: all 0.3s ease;
      position: relative;
    }
    
    .tab-btn.active {
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      color: white;
      box-shadow: 0 4px 15px rgba(99, 102, 241, 0.4);
      transform: translateY(-1px);
    }
    
    .tab-content h2 {
      color: white;
      font-size: var(--text-3xl);
      font-weight: var(--font-bold);
      margin-bottom: var(--space-8);
      text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
    }
    
    .form-group {
      margin-bottom: var(--space-6);
      text-align: left;
    }
    
    .form-group label {
      display: block;
      color: rgba(255, 255, 255, 0.9);
      font-weight: var(--font-bold);
      font-size: var(--text-base);
      margin-bottom: var(--space-3);
    }
    
    .modern-input {
      width: 100%;
      padding: 14px 18px;
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      color: white;
      font-size: 14px;
      transition: all 0.3s ease;
      box-sizing: border-box;
    }
    
    .modern-input::placeholder {
      color: rgba(255, 255, 255, 0.5);
    }
    
    .modern-input:focus {
      outline: none;
      border-color: #6366f1;
      box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
      background: rgba(255, 255, 255, 0.08);
    }
    
    .modern-btn {
      padding: 14px 24px;
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      border: none;
      border-radius: 12px;
      color: white;
      font-weight: 800;
      font-size: 16px;
      cursor: pointer;
      transition: all 0.3s ease;
      box-shadow: 0 4px 15px rgba(99, 102, 241, 0.4);
      position: relative;
      overflow: hidden;
    }
    
    .modern-btn:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(99, 102, 241, 0.6);
    }
    
    .modern-btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none;
    }
    
    .full-width {
      width: 100%;
      margin-top: var(--space-3);
    }
    
    .auth-footer {
      margin-top: var(--space-8);
      color: rgba(255, 255, 255, 0.7);
      font-size: var(--text-base);
    }
    
    .auth-link {
      color: #6366f1;
      text-decoration: none;
      font-weight: var(--font-bold);
      cursor: pointer;
      transition: all var(--transition-fast);
    }
    
    .auth-link:hover {
      color: #8b5cf6;
      text-decoration: underline;
      text-shadow: 0 0 10px rgba(99, 102, 241, 0.5);
    }
    
    .error-message {
      display: flex;
      align-items: center;
      gap: var(--space-3);
      background: rgba(239, 68, 68, 0.1);
      border: 1px solid rgba(239, 68, 68, 0.3);
      border-radius: 12px;
      padding: var(--space-4);
      margin-top: var(--space-6);
      color: #ef4444;
      font-size: var(--text-base);
      font-weight: var(--font-medium);
      backdrop-filter: blur(10px);
    }
    
    .error-icon {
      font-size: var(--text-xl);
      filter: drop-shadow(0 2px 4px rgba(239, 68, 68, 0.3));
    }
    
    .demo-login {
      margin-top: 2rem;
      padding: 1.5rem;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 16px;
      backdrop-filter: blur(10px);
    }
    
    .demo-login h4 {
      color: #06b6d4;
      font-size: 1.1rem;
      font-weight: 700;
      margin-bottom: 1rem;
      text-align: center;
      text-shadow: 0 0 20px rgba(6, 182, 212, 0.5);
    }
    
    .demo-buttons {
      display: flex;
      gap: 1rem;
    }
    
    .demo-btn {
      flex: 1;
      padding: 12px 20px;
      border: none;
      border-radius: 10px;
      font-weight: 700;
      font-size: 14px;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }
    
    .admin-btn {
      background: linear-gradient(135deg, #f59e0b, #d97706);
      color: white;
      box-shadow: 0 4px 15px rgba(245, 158, 11, 0.4);
    }
    
    .admin-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(245, 158, 11, 0.6);
    }
    
    .user-btn {
      background: linear-gradient(135deg, #10b981, #059669);
      color: white;
      box-shadow: 0 4px 15px rgba(16, 185, 129, 0.4);
    }
    
    .user-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(16, 185, 129, 0.6);
    }
    
    .btn-icon {
      font-size: 16px;
    }
  `]
})
export class AuthComponent implements OnInit {
  signupForm: FormGroup;
  loginForm: FormGroup;
  selectedTab = 0;
  loading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.signupForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    // Check if user is already logged in
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/']);
    }
  }

  onSignUp(): void {
    console.log('Sign up clicked', this.signupForm.value, this.signupForm.valid);
    
    if (this.signupForm.valid) {
      this.loading = true;
      this.errorMessage = '';

      const user: User = this.signupForm.value;
      console.log('Attempting to sign up user:', user);
      
      this.authService.signUp(user).subscribe({
        next: (createdUser) => {
          console.log('Sign up successful:', createdUser);
          this.authService.setCurrentUser(createdUser);
          this.router.navigate(['/']);
          this.loading = false;
        },
        error: (error) => {
          console.error('Sign up error:', error);
          // Fallback for demo purposes - create a mock user
          const mockUser: User = {
            id: Date.now(),
            name: user.name,
            email: user.email,
            role: 'USER'
          };
          console.log('Using mock user for demo:', mockUser);
          this.authService.setCurrentUser(mockUser);
          this.router.navigate(['/']);
          this.loading = false;
        }
      });
    } else {
      console.log('Form is invalid:', this.signupForm.errors);
      this.errorMessage = 'Please fill in all required fields correctly.';
    }
  }

  onLogin(): void {
    console.log('Login clicked', this.loginForm.value, this.loginForm.valid);
    
    if (this.loginForm.valid) {
      this.loading = true;
      this.errorMessage = '';

      const { email, password } = this.loginForm.value;
      console.log('Attempting to login:', { email, password: '***' });
      
      // Check for demo credentials first
      if (email === 'admin@gmail.com' && password === 'admin') {
        const adminUser: User = {
          id: 1,
          name: 'Admin',
          email: 'admin@gmail.com',
          role: 'ADMIN'
        };
        console.log('Using admin demo user:', adminUser);
        this.authService.setCurrentUser(adminUser);
        this.router.navigate(['/']);
        this.loading = false;
        return;
      }
      
      // Try backend login
      this.authService.login(email, password).subscribe({
        next: (user) => {
          console.log('Login successful:', user);
          this.authService.setCurrentUser(user);
          this.router.navigate(['/']);
          this.loading = false;
        },
        error: (error) => {
          console.error('Login error:', error);
          // Create a demo user for any valid email/password combination
          if (email && password && password.length >= 3) {
            const demoUser: User = {
              id: Date.now(),
              name: email.split('@')[0],
              email: email,
              role: 'USER'
            };
            console.log('Using demo user:', demoUser);
            this.authService.setCurrentUser(demoUser);
            this.router.navigate(['/']);
            this.loading = false;
          } else {
            this.errorMessage = 'Invalid credentials. Please try again.';
            this.loading = false;
          }
        }
      });
    } else {
      console.log('Form is invalid:', this.loginForm.errors);
      this.errorMessage = 'Please fill in all required fields correctly.';
    }
  }

  testAdminLogin(): void {
    console.log('Test admin login clicked');
    const adminUser: User = {
      id: 1,
      name: 'Admin',
      email: 'admin@gmail.com',
      role: 'ADMIN'
    };
    this.authService.setCurrentUser(adminUser);
    this.router.navigate(['/']);
  }

  testUserLogin(): void {
    console.log('Test user login clicked');
    const testUser: User = {
      id: 2,
      name: 'Test User',
      email: 'test@example.com',
      role: 'USER'
    };
    this.authService.setCurrentUser(testUser);
    this.router.navigate(['/']);
  }
}
