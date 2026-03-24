import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  FormControl,
  Validators,
  FormArray
} from '@angular/forms';
import { ApiService } from '../../shared/services/api.service';

@Component({
  selector: 'app-candidate-registration',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './candidate-registration.component.html',
  styleUrls: ['./candidate-registration.component.scss']
})
export class CandidateRegistrationComponent implements OnInit {
  registrationForm!: FormGroup;
  isSubmitting = false;
  submitSuccess = false;
  submitError = '';
  resumeFileName = '';

  availableSkills = [
    'Angular', 'React', 'Vue.js', 'TypeScript', 'JavaScript',
    'Node.js', 'Python', 'Java', 'Spring Boot', 'Django',
    'MySQL', 'PostgreSQL', 'MongoDB', 'Docker', 'Kubernetes',
    'AWS', 'Azure', 'Git', 'HTML', 'CSS', 'SCSS', 'Redux',
    'GraphQL', 'REST API', 'Microservices'
  ];

  positions = [
    'Frontend Developer',
    'Senior Frontend Developer',
    'Frontend Lead',
    'Backend Developer',
    'Senior Backend Developer',
    'Full Stack Developer',
    'Java Developer',
    'UI Developer',
    'DevOps Engineer',
    'QA Engineer',
    'Data Analyst',
    'Project Manager'
  ];

  noticePeriods = ['Immediate', '15 days', '30 days', '45 days', '60 days', '90 days'];

  constructor(private fb: FormBuilder, private apiService: ApiService) {}

  ngOnInit() {
    this.registrationForm = this.fb.group({
      fullName: new FormControl('', [Validators.required, Validators.minLength(3)]),
      email: new FormControl('', [Validators.required, Validators.email]),
      phone: new FormControl('', [
        Validators.required,
        Validators.pattern('^[6-9][0-9]{9}$')
      ]),
      experience: new FormControl('', [
        Validators.required,
        Validators.min(0),
        Validators.max(50)
      ]),
      skills: new FormArray([], Validators.required),
      currentCompany: new FormControl('', Validators.required),
      currentCTC: new FormControl('', Validators.required),
      expectedCTC: new FormControl('', Validators.required),
      noticePeriod: new FormControl('', Validators.required),
      appliedPosition: new FormControl('', Validators.required),
      resumeUrl: new FormControl('')
    });
  }

  get skillsArray(): FormArray {
    return this.registrationForm.get('skills') as FormArray;
  }

  isSkillSelected(skill: string): boolean {
    return this.skillsArray.value.includes(skill);
  }

  toggleSkill(skill: string) {
    const index = this.skillsArray.value.indexOf(skill);
    if (index > -1) {
      this.skillsArray.removeAt(index);
    } else {
      if (this.skillsArray.length >= 10) return;
      this.skillsArray.push(new FormControl(skill));
    }
  }

  onResumeChange(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      this.resumeFileName = file.name;
      this.registrationForm.patchValue({ resumeUrl: file.name });
    }
  }

  isInvalid(fieldName: string): boolean {
    const ctrl = this.registrationForm.get(fieldName);
    return !!(ctrl && ctrl.invalid && ctrl.touched);
  }

  getError(fieldName: string): string {
    const ctrl = this.registrationForm.get(fieldName);
    if (!ctrl || !ctrl.errors || !ctrl.touched) return '';
    if (ctrl.errors['required']) return 'This field is required';
    if (ctrl.errors['email']) return 'Please enter a valid email address';
    if (ctrl.errors['minlength']) return `Minimum ${ctrl.errors['minlength'].requiredLength} characters required`;
    if (ctrl.errors['pattern']) return 'Please enter a valid 10-digit Indian phone number';
    if (ctrl.errors['min']) return 'Experience cannot be negative';
    if (ctrl.errors['max']) return 'Experience cannot exceed 50 years';
    return 'Invalid value';
  }

  onSubmit() {
    if (this.registrationForm.invalid) {
      this.registrationForm.markAllAsTouched();
      return;
    }

    if (this.skillsArray.length === 0) {
      return;
    }

    this.isSubmitting = true;
    this.submitSuccess = false;
    this.submitError = '';

    this.apiService.createCandidate(this.registrationForm.value).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.submitSuccess = true;
        this.registrationForm.reset();
        while (this.skillsArray.length) {
          this.skillsArray.removeAt(0);
        }
        this.resumeFileName = '';
        setTimeout(() => (this.submitSuccess = false), 5000);
      },
      error: (err) => {
        this.isSubmitting = false;
        this.submitError = 'Failed to submit application. Make sure json-server is running on port 3000.';
        console.error(err);
      }
    });
  }

  resetForm() {
    this.registrationForm.reset();
    while (this.skillsArray.length) {
      this.skillsArray.removeAt(0);
    }
    this.resumeFileName = '';
    this.submitSuccess = false;
    this.submitError = '';
  }
}
