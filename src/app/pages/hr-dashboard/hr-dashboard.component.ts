import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../shared/services/api.service';
import { Candidate, Interview } from '../../shared/models/candidate.model';

@Component({
  selector: 'app-hr-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './hr-dashboard.component.html',
  styleUrls: ['./hr-dashboard.component.scss']
})
export class HrDashboardComponent implements OnInit {
  candidates: Candidate[] = [];
  interviews: Interview[] = [];
  isLoading = true;
  errorMessage = '';

  stats = {
    total: 0,
    scheduled: 0,
    selected: 0,
    rejected: 0
  };

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.isLoading = true;
    this.apiService.getCandidates().subscribe({
      next: (data) => {
        this.candidates = data;
        this.calculateStats();
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = 'Unable to load data. Please ensure json-server is running on port 3000 (run: npm run json-server).';
        this.isLoading = false;
        console.error(err);
      }
    });

    this.apiService.getInterviews().subscribe({
      next: (data) => {
        this.interviews = data;
      }
    });
  }

  calculateStats() {
    this.stats.total = this.candidates.length;
    this.stats.scheduled = this.candidates.filter(c =>
      c.status === 'HR Scheduled' || c.status === 'Technical Round' || c.status === 'Manager Round'
    ).length;
    this.stats.selected = this.candidates.filter(c =>
      c.status === 'Selected' || c.status === 'Offer Released' || c.status === 'Joined'
    ).length;
    this.stats.rejected = this.candidates.filter(c => c.status === 'Rejected').length;
  }

  getInterviewForCandidate(candidateId: number): Interview | undefined {
    return this.interviews.find(i => i.candidateId === candidateId);
  }

  getStatusClass(status: string): string {
    const map: Record<string, string> = {
      'Applied': 'badge-applied',
      'HR Scheduled': 'badge-scheduled',
      'HR Cleared': 'badge-cleared',
      'Technical Round': 'badge-technical',
      'Technical Cleared': 'badge-cleared',
      'Manager Round': 'badge-technical',
      'Selected': 'badge-selected',
      'Rejected': 'badge-rejected',
      'Offer Released': 'badge-offered',
      'Joined': 'badge-joined',
      'On Hold': 'badge-onhold'
    };
    return map[status] || 'badge-applied';
  }
}
