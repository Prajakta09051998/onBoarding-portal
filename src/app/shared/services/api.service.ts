import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Candidate, Interview, Feedback } from '../models/candidate.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  // Candidates
  getCandidates(): Observable<Candidate[]> {
    return this.http.get<Candidate[]>(`${this.baseUrl}/candidates`);
  }

  getCandidateById(id: number): Observable<Candidate> {
    return this.http.get<Candidate>(`${this.baseUrl}/candidates/${id}`);
  }

  createCandidate(candidate: Candidate): Observable<Candidate> {
    const today = new Date().toISOString().split('T')[0];
    return this.http.post<Candidate>(`${this.baseUrl}/candidates`, {
      ...candidate,
      appliedDate: today,
      status: 'Applied'
    });
  }

  updateCandidateStatus(id: number, status: string): Observable<Candidate> {
    return this.http.patch<Candidate>(`${this.baseUrl}/candidates/${id}`, { status });
  }

  // Interviews
  getInterviews(): Observable<Interview[]> {
    return this.http.get<Interview[]>(`${this.baseUrl}/interviews`);
  }

  createInterview(interview: Interview): Observable<Interview> {
    return this.http.post<Interview>(`${this.baseUrl}/interviews`, {
      ...interview,
      status: 'Scheduled'
    });
  }

  // Feedbacks
  getFeedbacks(): Observable<Feedback[]> {
    return this.http.get<Feedback[]>(`${this.baseUrl}/feedbacks`);
  }

  createFeedback(feedback: Feedback): Observable<Feedback> {
    const today = new Date().toISOString().split('T')[0];
    return this.http.post<Feedback>(`${this.baseUrl}/feedbacks`, {
      ...feedback,
      submittedDate: today
    });
  }
}
