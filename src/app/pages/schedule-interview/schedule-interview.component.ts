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
import { Candidate } from '../../shared/models/candidate.model';

@Component({
  selector: 'app-schedule-interview',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './schedule-interview.component.html',
  styleUrls: ['./schedule-interview.component.scss']
})
export class ScheduleInterviewComponent implements OnInit {
  scheduleForm!: FormGroup;
  candidates: Candidate[] = [];
  isSubmitting = false;
  submitSuccess = false;
  submitError = '';

  rounds = ['HR Round', 'Technical Round', 'Manager Round', 'Final Round'];
  modes = ['Online', 'Offline'];

  constructor(private fb: FormBuilder, private apiService: ApiService) {}

  ngOnInit() {
    this.scheduleForm = this.fb.group({
      candidateId: new FormControl('', Validators.required),
      candidateName: new FormControl(''),
      round: new FormControl('', Validators.required),
      interviewDate: new FormControl('', Validators.required),
      interviewTime: new FormControl('', Validators.required),
      mode: new FormControl('Online', Validators.required),
      interviewerName: new FormControl('', Validators.required),
      meetingLink: new FormControl(''),
      location: new FormControl(''),
      remarks: new FormControl('')
    });

    this.scheduleForm.get('mode')?.valueChanges.subscribe((mode) => {
      const meetingLink = this.scheduleForm.get('meetingLink');
      const location = this.scheduleForm.get('location');
      if (mode === 'Online') {
        meetingLink?.setValidators(Validators.required);
        location?.clearValidators();
      } else {
        location?.setValidators(Validators.required);
        meetingLink?.clearValidators();
      }
      meetingLink?.updateValueAndValidity();
      location?.updateValueAndValidity();
    });

    this.loadCandidates();
  }

  loadCandidates() {
    this.apiService.getCandidates().subscribe({
      next: (data) => {
        this.candidates = data.filter(c => c.status !== 'Rejected' && c.status !== 'Joined');
      },
      error: (err) => console.error(err)
    });
  }

  onCandidateChange(event: Event) {
    const id = +(event.target as HTMLSelectElement).value;
    const candidate = this.candidates.find(c => c.id === id);
    if (candidate) {
      this.scheduleForm.patchValue({ candidateName: candidate.fullName });
    }
  }

  isInvalid(fieldName: string): boolean {
    const ctrl = this.scheduleForm.get(fieldName);
    return !!(ctrl && ctrl.invalid && ctrl.touched);
  }

  getError(fieldName: string): string {
    const ctrl = this.scheduleForm.get(fieldName);
    if (!ctrl || !ctrl.errors || !ctrl.touched) return '';
    if (ctrl.errors['required']) return 'This field is required';
    return 'Invalid value';
  }

  get isOnline(): boolean {
    return this.scheduleForm.get('mode')?.value === 'Online';
  }

  onSubmit() {
    if (this.scheduleForm.invalid) {
      this.scheduleForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.submitSuccess = false;
    this.submitError = '';

    const formValue = this.scheduleForm.value;
    const interview = {
      ...formValue,
      candidateId: +formValue.candidateId
    };

    this.apiService.createInterview(interview).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.submitSuccess = true;
        this.scheduleForm.reset({ mode: 'Online' });
        setTimeout(() => (this.submitSuccess = false), 5000);
      },
      error: (err) => {
        this.isSubmitting = false;
        this.submitError = 'Failed to schedule interview. Ensure json-server is running on port 3000.';
        console.error(err);
      }
    });
  }

  resetForm() {
    this.scheduleForm.reset({ mode: 'Online' });
    this.submitSuccess = false;
    this.submitError = '';
  }

  getMinDate(): string {
    return new Date().toISOString().split('T')[0];
  }
}
