import { Routes } from '@angular/router';
import { FeedComponent } from './features/feed/feed/feed.component';
import { LoginComponent } from './core/login/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { Profile } from './features/profile/profile/profile.component';
import { AuthGuard } from './core/auth/auth.guard';
import { MainLayoutComponent } from './features/main/main-page/main-page.component';
import { AppLayout } from './core/layout/app-layout/app-layout.component';

export const routes: Routes = [
  // Utan layout 
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // Med main-layout
  {
    path: '',
    component: AppLayout,
    canActivate: [AuthGuard],
    children: [
      { path: 'feed', component: MainLayoutComponent },
      { path: 'profile/:id', loadComponent: () => import('./features/profile/profile/profile.component').then(m => m.Profile) },
      { path: '', redirectTo: 'feed', pathMatch: 'full' }
    ]
  },

  // fallback
    { path: '**', redirectTo: 'feed' }
];
