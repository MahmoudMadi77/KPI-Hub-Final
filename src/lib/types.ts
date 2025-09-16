export type Role = 'admin' | 'user' | 'super-admin';

export type User = {
  id: string;
  name: string;
  email: string;
  password?: string; // Optional for security reasons on client-side
  role: Role;
  avatarUrl: string;
};

export type Comment = {
  id: string;
  userId: string;
  text: string;
  timestamp: string;
};

export type Report = {
  id: string;
  userId: string;
  progressText: string;
  reportUrl?: string;
  supportingDocsUrls?: string[];
  submittedAt: string;
  comments: Comment[];
};

export type KpiStatus = 'Pending Submission' | 'Submitted' | 'Feedback Provided' | 'Completed';

export interface KPI {
  id: string;
  title: string;
  description: string;
  creatorId: string;
  assignedTo: string[];
  reportTemplateUrl: string;
  status: KpiStatus;
  reports: Report[];
}
