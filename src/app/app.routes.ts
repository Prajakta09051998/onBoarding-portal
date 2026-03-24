import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'registration',
    loadComponent: () =>
      import('./pages/candidate-registration/candidate-registration.component').then(
        (m) => m.CandidateRegistrationComponent
      )
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./pages/hr-dashboard/hr-dashboard.component').then(
        (m) => m.HrDashboardComponent
      )
  },
  {
    path: 'schedule-interview',
    loadComponent: () =>
      import('./pages/schedule-interview/schedule-interview.component').then(
        (m) => m.ScheduleInterviewComponent
      )
  },
  {
    path: 'feedback',
    loadComponent: () =>
      import('./pages/interview-feedback/interview-feedback.component').then(
        (m) => m.InterviewFeedbackComponent
      )
  },
  {
    path: 'hiring-status',
    loadComponent: () =>
      import('./pages/hiring-status-tracker/hiring-status-tracker.component').then(
        (m) => m.HiringStatusTrackerComponent
      )
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
