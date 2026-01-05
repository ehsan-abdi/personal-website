import { Routes } from '@angular/router';
import { MainLayoutComponent } from './components/layout/main-layout/main-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' }, // Redirect empty to home
      { 
        path: 'home', 
        loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent) 
      },
      { 
        path: 'portfolio', 
        loadComponent: () => import('./features/portfolio/portfolio.component').then(m => m.PortfolioComponent) 
      },
      { 
        path: 'education', 
        loadComponent: () => import('./features/education/education.component').then(m => m.EducationComponent) 
      },
      { 
        path: 'resume', 
        loadComponent: () => import('./features/resume/resume.component').then(m => m.ResumeComponent) 
      },
      { 
        path: 'gallery', 
        loadComponent: () => import('./features/gallery/gallery.component').then(m => m.GalleryComponent) 
      },
      { 
        path: 'contact', 
        loadComponent: () => import('./features/contact/contact.component').then(m => m.ContactComponent) 
      },
      { 
        path: 'success', 
        loadComponent: () => import('./features/success/success.component').then(m => m.SuccessComponent)
      },
    ]
  },
  // Catch-all route to redirect unknown paths back to home
  { path: '**', redirectTo: 'home' }
];