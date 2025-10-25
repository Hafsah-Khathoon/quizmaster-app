import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';
import { NzAlertModule } from 'ng-zorro-antd/alert';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzBreadCrumbModule } from 'ng-zorro-antd/breadcrumb';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { NzDropDownModule } from 'ng-zorro-antd/dropdown';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { AuthService } from './services/auth.service';
import { User } from './models/quiz.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    NzAlertModule,
    NzLayoutModule,
    NzBreadCrumbModule,
    NzButtonModule,
    NzAvatarModule,
    NzDropDownModule,
    NzMenuModule
  ],
  templateUrl: './app.component.html',
  styles: [`
    .app-container {
      min-height: 100vh;
      background: var(--color-background);
      display: flex;
      flex-direction: column;
    }

    /* Professional Header */
    .app-header {
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
      position: sticky;
      top: 0;
      z-index: 1000;
    }

    .header-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 var(--space-6);
      height: 72px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    /* Logo Section */
    .logo-section {
      display: flex;
      align-items: center;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: var(--space-3);
      text-decoration: none;
      transition: all var(--transition-fast);
    }

    .logo:hover {
      transform: translateY(-1px);
    }

    .logo-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      border-radius: var(--radius-lg);
      color: white;
      box-shadow: 0 4px 15px rgba(99, 102, 241, 0.4);
    }

    .logo-text {
      font-size: var(--text-xl);
      font-weight: var(--font-bold);
      color: white;
      letter-spacing: -0.025em;
    }

    /* Navigation */
    .main-nav {
      display: flex;
      align-items: center;
      gap: var(--space-2);
    }

    .nav-link {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      padding: var(--space-3) var(--space-4);
      border-radius: var(--radius-lg);
      color: rgba(255, 255, 255, 0.7);
      text-decoration: none;
      font-weight: var(--font-bold);
      font-size: var(--text-sm);
      transition: all var(--transition-fast);
      position: relative;
    }

    .nav-link:hover {
      color: white;
      background: rgba(255, 255, 255, 0.1);
    }

    .nav-link.active {
      color: #6366f1;
      background: rgba(99, 102, 241, 0.1);
    }

    .nav-link.active::after {
      content: '';
      position: absolute;
      bottom: -1px;
      left: 50%;
      transform: translateX(-50%);
      width: 20px;
      height: 2px;
      background: var(--color-brand-primary);
      border-radius: var(--radius-full);
    }

    .nav-icon {
      width: 20px;
      height: 20px;
      stroke: currentColor;
    }

    /* User Actions */
    .user-actions {
      display: flex;
      align-items: center;
    }

    .auth-section {
      display: flex;
      align-items: center;
    }

    .user-section {
      position: relative;
    }

    .user-profile {
      display: flex;
      align-items: center;
      gap: var(--space-3);
      padding: var(--space-2) var(--space-3);
      border-radius: var(--radius-lg);
      cursor: pointer;
      transition: all var(--transition-fast);
      border: 1px solid transparent;
    }

    .user-profile:hover {
      background: var(--color-surface-hover);
      border-color: var(--color-border);
    }

    .user-avatar {
      width: 36px;
      height: 36px;
      border-radius: var(--radius-full);
      background: var(--gradient-primary);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--color-text-inverse);
      font-weight: var(--font-semibold);
      font-size: var(--text-sm);
    }

    .user-info {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }

    .user-name {
      font-size: var(--text-sm);
      font-weight: var(--font-bold);
      color: white;
      line-height: var(--leading-tight);
    }

    .user-role {
      font-size: var(--text-xs);
      color: var(--color-text-tertiary);
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .dropdown-icon {
      color: var(--color-text-tertiary);
      transition: transform var(--transition-fast);
    }

    .user-profile:hover .dropdown-icon {
      transform: rotate(180deg);
    }

    /* User Dropdown */
    .user-dropdown {
      position: absolute;
      top: calc(100% + var(--space-2));
      right: 0;
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-xl);
      box-shadow: var(--shadow-xl);
      padding: var(--space-2);
      min-width: 200px;
      z-index: 1000;
      animation: scaleIn var(--transition-normal);
    }

    .dropdown-item {
      display: flex;
      align-items: center;
      gap: var(--space-3);
      padding: var(--space-3) var(--space-4);
      border-radius: var(--radius-lg);
      color: var(--color-text-secondary);
      text-decoration: none;
      font-size: var(--text-sm);
      font-weight: var(--font-medium);
      transition: all var(--transition-fast);
      cursor: pointer;
    }

    .dropdown-item:hover {
      background: var(--color-surface-hover);
      color: var(--color-text-primary);
    }

    .dropdown-item.logout-item:hover {
      background: var(--color-error-light);
      color: var(--color-error);
    }

    .dropdown-divider {
      height: 1px;
      background: var(--color-border);
      margin: var(--space-2) 0;
    }

    /* Main Content */
    .app-main {
      flex: 1;
      background: var(--color-background);
    }

    /* Professional Footer */
    .app-footer {
      background: var(--color-surface);
      border-top: 1px solid var(--color-border);
      margin-top: auto;
    }

    .footer-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: var(--space-16) var(--space-6) var(--space-8);
    }

    .footer-content {
      display: grid;
      grid-template-columns: 1fr 2fr;
      gap: var(--space-16);
      margin-bottom: var(--space-12);
    }

    .footer-brand {
      display: flex;
      flex-direction: column;
      gap: var(--space-4);
    }

    .footer-logo {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      font-size: var(--text-lg);
      font-weight: var(--font-bold);
      color: var(--color-text-primary);
    }

    .footer-description {
      color: var(--color-text-secondary);
      font-size: var(--text-sm);
      line-height: var(--leading-relaxed);
    }

    .footer-links {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: var(--space-8);
    }

    .footer-section h4 {
      font-size: var(--text-sm);
      font-weight: var(--font-semibold);
      color: var(--color-text-primary);
      margin-bottom: var(--space-4);
    }

    .footer-section a {
      display: block;
      color: var(--color-text-secondary);
      text-decoration: none;
      font-size: var(--text-sm);
      margin-bottom: var(--space-2);
      transition: color var(--transition-fast);
    }

    .footer-section a:hover {
      color: var(--color-brand-primary);
    }

    .footer-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: var(--space-8);
      border-top: 1px solid var(--color-border);
    }

    .footer-bottom p {
      color: var(--color-text-tertiary);
      font-size: var(--text-sm);
    }

    .footer-legal {
      display: flex;
      gap: var(--space-6);
    }

    .footer-legal a {
      color: var(--color-text-tertiary);
      text-decoration: none;
      font-size: var(--text-sm);
      transition: color var(--transition-fast);
    }

    .footer-legal a:hover {
      color: var(--color-brand-primary);
    }

    /* Responsive Design */
    @media (max-width: 768px) {
      .header-container {
        padding: 0 var(--space-4);
        height: 64px;
      }

      .main-nav {
        display: none;
      }

      .footer-content {
        grid-template-columns: 1fr;
        gap: var(--space-8);
      }

      .footer-links {
        grid-template-columns: 1fr;
        gap: var(--space-6);
      }

      .footer-bottom {
        flex-direction: column;
        gap: var(--space-4);
        text-align: center;
      }

      .footer-legal {
        justify-content: center;
      }
    }

    @media (max-width: 480px) {
      .logo-text {
        display: none;
      }

      .user-info {
        display: none;
      }
    }
  `]
})
export class AppComponent implements OnInit {
  title = 'Quiz App';
  currentUser: User | null = null;
  showUserMenu = false;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    // Get current user from auth service
    this.currentUser = this.authService.getCurrentUser();
    
    // Subscribe to user changes
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  logout(): void {
    this.authService.logout();
    this.showUserMenu = false;
  }

  toggleUserMenu(): void {
    this.showUserMenu = !this.showUserMenu;
  }
}
