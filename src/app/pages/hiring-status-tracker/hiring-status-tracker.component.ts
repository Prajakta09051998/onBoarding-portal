import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../shared/services/api.service';
import { Candidate, HIRING_STEPS, HiringStatus } from '../../shared/models/candidate.model';

@Component({
  selector: 'app-hiring-status-tracker',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './hiring-status-tracker.component.html',
  styleUrls: ['./hiring-status-tracker.component.scss']
})
export class HiringStatusTrackerComponent implements OnInit {
  candidates: Candidate[] = [];
  filteredCandidates: Candidate[] = [];
  selectedCandidate: Candidate | null = null;
  isLoading = true;
  searchQuery = '';
  filterStatus = '';

  hiringSteps = HIRING_STEPS;

  statusOptions: string[] = [
    'All',
    'Applied',
    'HR Scheduled',
    'HR Cleared',
    'Technical Round',
    'Technical Cleared',
    'Manager Round',
    'Selected',
    'Rejected',
    'Offer Released',
    'Joined'
  ];

  stepDescriptions: Partial<Record<HiringStatus, string>> = {
    'Applied': 'Candidate has submitted their application',
    'HR Scheduled': 'HR round has been scheduled',
    'HR Cleared': 'Candidate cleared the HR screening round',
    'Technical Round': 'Technical assessment is in progress',
    'Technical Cleared': 'Candidate passed the technical evaluation',
    'Manager Round': 'Final discussion with hiring manager',
    'Selected': 'Candidate has been selected for the role',
    'Offer Released': 'Offer letter has been sent to candidate',
    'Joined': 'Candidate has joined the organization'
  };

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.loadCandidates();
  }

  loadCandidates() {
    this.isLoading = true;
    this.apiService.getCandidates().subscribe({
      next: (data) => {
        this.candidates = data;
        this.filteredCandidates = data;
        if (data.length > 0) {
          this.selectedCandidate = data[0];
        }
        this.isLoading = false;
      },
      error: (err) => {
        this.isLoading = false;
        console.error(err);
      }
    });
  }

  onSearch() {
    this.applyFilters();
  }

  onFilterChange() {
    this.applyFilters();
  }

  applyFilters() {
    this.filteredCandidates = this.candidates.filter(c => {
      const matchSearch = !this.searchQuery ||
        c.fullName.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        c.appliedPosition.toLowerCase().includes(this.searchQuery.toLowerCase());

      const matchStatus = !this.filterStatus || this.filterStatus === 'All' ||
        c.status === this.filterStatus;

      return matchSearch && matchStatus;
    });
  }

  selectCandidate(candidate: Candidate) {
    this.selectedCandidate = candidate;
  }

  getStepStatus(step: HiringStatus): 'completed' | 'current' | 'upcoming' | 'rejected' {
    if (!this.selectedCandidate) return 'upcoming';

    const candidateStatus = this.selectedCandidate.status as HiringStatus;

    if (candidateStatus === 'Rejected') {
      return 'rejected';
    }

    const currentIndex = this.hiringSteps.indexOf(candidateStatus);
    const stepIndex = this.hiringSteps.indexOf(step);

    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'current';
    return 'upcoming';
  }

  getStepIcon(step: HiringStatus, status: string): string {
    if (status === 'completed') return 'check_circle';
    if (status === 'rejected') return 'cancel';
    return this.getStepSpecificIcon(step);
  }

  getStepSpecificIcon(step: HiringStatus): string {
    const icons: Partial<Record<HiringStatus, string>> = {
      'Applied': 'assignment_ind',
      'HR Scheduled': 'event',
      'HR Cleared': 'how_to_reg',
      'Technical Round': 'code',
      'Technical Cleared': 'verified',
      'Manager Round': 'manage_accounts',
      'Selected': 'star',
      'Offer Released': 'local_offer',
      'Joined': 'celebration'
    };
    return icons[step] || 'circle';
  }

  getStepDescription(step: HiringStatus): string {
    return this.stepDescriptions[step] || '';
  }

  getStatusBadgeClass(status: string): string {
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
      'Joined': 'badge-joined'
    };
    return map[status] || 'badge-applied';
  }

  getProgressPercent(): number {
    if (!this.selectedCandidate) return 0;
    if (this.selectedCandidate.status === 'Rejected') return 15;
    const index = this.hiringSteps.indexOf(this.selectedCandidate.status as HiringStatus);
    if (index === -1) return 0;
    return Math.round(((index + 1) / this.hiringSteps.length) * 100);
  }
}
