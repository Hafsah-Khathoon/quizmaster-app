import { Routes } from '@angular/router';
import { QuizListComponent } from './components/quiz-list/quiz-list.component';
import { QuizTakerComponent } from './components/quiz-taker/quiz-taker.component';
import { QuizHistoryComponent } from './components/quiz-history/quiz-history.component';
import { AuthComponent } from './components/auth/auth.component';
import { AdminQuizManagementComponent } from './components/admin-quiz-management/admin-quiz-management.component';
import { AuthGuard } from './guards/auth.guard';

export const appRoutes: Routes = [
  { path: '', component: QuizListComponent },
  { path: 'login', component: AuthComponent },
  { path: 'admin/quizzes', component: AdminQuizManagementComponent, canActivate: [AuthGuard] },
  { path: 'quiz/:id', component: QuizTakerComponent, canActivate: [AuthGuard] },
  { path: 'history', component: QuizHistoryComponent, canActivate: [AuthGuard] },
  { path: 'history/:id', component: QuizHistoryComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '' }
];


