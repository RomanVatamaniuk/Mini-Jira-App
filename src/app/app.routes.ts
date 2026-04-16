import { Routes } from '@angular/router';
import { authGuard } from './auth/guards/auth.guard';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { DashboardComponent } from './dashboard/dashboard.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { 
    path: 'dashboard', 
    component: DashboardComponent, 
    canActivate: [authGuard]
  },
  { 
    path: 'task/:id', 
    loadComponent: () => import('./details/task-detail/task-detail.component').then(m => m.TaskDetailComponent),
    canActivate: [authGuard] 
  },
  { 
    path: 'profile', 
    loadComponent: () => import('./details/user-profile/user-profile.component').then(m => m.UserProfileComponent),
    canActivate: [authGuard] 
  }
];