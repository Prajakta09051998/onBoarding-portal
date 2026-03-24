import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  isMobileOpen = false;

  navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
    { path: '/registration', label: 'Registration', icon: 'person_add' },
    { path: '/schedule-interview', label: 'Schedule Interview', icon: 'event' },
    { path: '/feedback', label: 'Feedback', icon: 'rate_review' },
    { path: '/hiring-status', label: 'Hiring Status', icon: 'track_changes' }
  ];

  toggleMobile() {
    this.isMobileOpen = !this.isMobileOpen;
  }
}
