import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';
import { ApiService } from '../../shared/services/api.service';
import { Candidate, Feedback } from '../../shared/models/candidate.model';

@Component({
  selector: 'app-interview-feedback',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './interview-feedback.component.html',
  styleUrls: ['./interview-feedback.component.scss']
})
export class InterviewFeedbackComponent implements OnInit {
  feedbackForm!: FormGroup;
  candidates: Candidate[] = [];
  recentFeedbacks: Feedback[] = [];
  isSubmitting = false;
  submitSuccess = false;
  submitError = '';
  hoveredRating = 0;

  rounds = ['HR Round', 'Technical Round', 'Manager Round', 'Final Round'];
  statuses = ['Shortlisted', 'Rejected', 'Next Round', 'On Hold'];

  constructor(private fb: FormBuilder, private apiService: ApiService) {}

  ngOnInit() {
    this.feedbackForm = this.fb.group({
      candidateId: new FormControl('', Validators.required),
      candidateName: new FormControl(''),
      round: new FormControl('', Validators.required),
      rating: new FormControl(0, [Validators.required, Validators.min(1), Validators.max(5)]),
      feedback: new FormControl('', [Validators.required, Validators.minLength(10)]),
      status: new FormControl('', Validators.required)
    });

    this.loadData();
  }

  loadData() {
    this.apiService.getCandidates().subscribe({
      next: (data) => {
        this.candidates = data;
      }
    });

    this.apiService.getFeedbacks().subscribe({
      next: (data) => {
        this.recentFeedbacks = data.sort((a, b) => (b.id || 0) - (a.id || 0)).slice(0, 5);
      }
    });
  }

  onCandidateChange(event: Event) {
    const id = +(event.target as HTMLSelectElement).value;
    const candidate = this.candidates.find(c => c.id === id);
    if (candidate) {
      this.feedbackForm.patchValue({ candidateName: candidate.fullName });
    }
  }

  setRating(rating: number) {
    this.feedbackForm.patchValue({ rating });
  }

  getRatingLabel(rating: number): string {
    const labels = ['', 'Poor', 'Below Average', 'Average', 'Good', 'Excellent'];
    return labels[rating] || '';
  }

  getRatingColor(rating: number): string {
    if (rating <= 1) return '#ef4444';
    if (rating <= 2) return '#f97316';
    if (rating <= 3) return '#eab308';
    if (rating <= 4) return '#22c55e';
    return '#16a34a';
  }

  isInvalid(fieldName: string): boolean {
    const ctrl = this.feedbackForm.get(fieldName);
    return !!(ctrl && ctrl.invalid && ctrl.touched);
  }

  getError(fieldName: string): string {
    const ctrl = this.feedbackForm.get(fieldName);
    if (!ctrl || !ctrl.errors || !ctrl.touched) return '';
    if (ctrl.errors['required']) return 'This field is required';
    if (ctrl.errors['min']) return 'Please provide a rating';
    if (ctrl.errors['minlength']) return 'Feedback must be at least 10 characters';
    return 'Invalid value';
  }

  getStatusClass(status: string): string {
    const map: Record<string, string> = {
      'Shortlisted': 'badge-shortlisted',
      'Rejected': 'badge-rejected',
      'Next Round': 'badge-nextround',
      'On Hold': 'badge-onhold'
    };
    return map[status] || 'badge-applied';
  }

  onSubmit() {
    if (this.feedbackForm.invalid) {
      this.feedbackForm.markAllAsTouched();
      return;
    }
    if (!this.feedbackForm.get('rating')?.value) {
      this.feedbackForm.get('rating')?.markAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.submitSuccess = false;
    this.submitError = '';

    const formValue = this.feedbackForm.value;
    this.apiService.createFeedback({
      ...formValue,
      candidateId: +formValue.candidateId
    }).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.submitSuccess = true;
        this.feedbackForm.reset();
        this.loadData();
        setTimeout(() => (this.submitSuccess = false), 5000);
      },
      error: (err) => {
        this.isSubmitting = false;
        this.submitError = 'Failed to submit feedback. Ensure json-server is running on port 3000.';
        console.error(err);
      }
    });
  }

  resetForm() {
    this.feedbackForm.reset();
    this.submitSuccess = false;
    this.submitError = '';
  }
}
