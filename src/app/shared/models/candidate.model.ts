export interface Candidate {
  id?: number;
  fullName: string;
  email: string;
  phone: string;
  experience: number;
  skills: string[];
  currentCompany: string;
  currentCTC: string;
  expectedCTC: string;
  noticePeriod: string;
  appliedPosition: string;
  resumeUrl?: string;
  appliedDate?: string;
  status?: string;
}

export interface Interview {
  id?: number;
  candidateId: number;
  candidateName: string;
  round: string;
  interviewDate: string;
  interviewTime: string;
  mode: 'Online' | 'Offline';
  interviewerName: string;
  meetingLink?: string;
  location?: string;
  remarks?: string;
  status?: string;
}

export interface Feedback {
  id?: number;
  candidateId: number;
  candidateName: string;
  round: string;
  rating: number;
  feedback: string;
  status: 'Shortlisted' | 'Rejected' | 'Next Round' | 'On Hold';
  submittedDate?: string;
}

export type HiringStatus =
  | 'Applied'
  | 'HR Scheduled'
  | 'HR Cleared'
  | 'Technical Round'
  | 'Technical Cleared'
  | 'Manager Round'
  | 'Selected'
  | 'Rejected'
  | 'Offer Released'
  | 'Joined';

export const HIRING_STEPS: HiringStatus[] = [
  'Applied',
  'HR Scheduled',
  'HR Cleared',
  'Technical Round',
  'Technical Cleared',
  'Manager Round',
  'Selected',
  'Offer Released',
  'Joined'
];
