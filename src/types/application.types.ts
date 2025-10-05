export type ApplicationStatus = 'applied' | 'interview' | 'offer' | 'rejected';

export interface Application {
  id: string;
  jobId: string;
  cvId: string;
  status: ApplicationStatus;
  appliedDate: string;
  notes: string;
  matchScore?: number;
}
