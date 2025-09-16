import { User, KPI } from './types';

export const users: User[] = [
  {
    id: 'user-super-admin',
    name: 'Dr. Super Admin',
    email: 'super@example.com',
    password: 'password123',
    role: 'super-admin',
    avatarUrl: 'https://picsum.photos/seed/100/100/100',
  },
  {
    id: 'user-admin',
    name: 'Dr. Admin',
    email: 'admin@example.com',
    password: 'password123',
    role: 'admin',
    avatarUrl: 'https://picsum.photos/seed/101/100/100',
  },
  {
    id: 'user-1',
    name: 'Faculty Member 1',
    email: 'faculty1@example.com',
    password: 'password123',
    role: 'user',
    avatarUrl: 'https://picsum.photos/seed/102/100/100',
  },
  {
    id: 'user-2',
    name: 'Faculty Member 2',
    email: 'faculty2@example.com',
    password: 'password123',
    role: 'user',
    avatarUrl: 'https://picsum.photos/seed/103/100/100',
  },
];

export let kpis: KPI[] = [
  {
    id: 'kpi-1',
    title: 'Q1 Research Publications',
    description: 'Submit all research papers published in the first quarter. Please use the provided template.',
    creatorId: 'user-admin',
    assignedTo: ['user-1'],
    reportTemplateUrl: '/templates/q1_research_template.docx',
    status: 'Feedback Provided',
    reports: [
      {
        id: 'report-1-1',
        userId: 'user-1',
        progressText: "Have submitted the report with 2 published papers. One is still under review, and I've attached the draft.",
        reportUrl: '/uploads/user-1-q1-report.pdf',
        supportingDocsUrls: ['/uploads/user-1-q1-docs.zip'],
        submittedAt: '2024-03-28T10:00:00Z',
        comments: [
          {
            id: 'comment-1-1-1',
            userId: 'user-admin',
            text: 'Thank you for the submission. Please provide an estimated timeline for the paper under review.',
            timestamp: '2024-03-29T14:00:00Z',
          },
           {
            id: 'comment-1-1-2',
            userId: 'user-1',
            text: 'We expect to receive the reviewers feedback by mid-April. I will update you as soon as I hear back.',
            timestamp: '2024-03-30T09:00:00Z',
          },
        ],
      },
    ],
  },
  {
    id: 'kpi-2',
    title: 'Student Mentorship Program Participation',
    description: 'Document your participation in the student mentorship program, including number of students mentored and total hours.',
    creatorId: 'user-admin',
    assignedTo: ['user-1', 'user-2'],
    reportTemplateUrl: '/templates/mentorship_template.docx',
    status: 'Pending Submission',
    reports: [],
  },
  {
    id: 'kpi-3',
    title: 'Community Outreach Initiatives',
    description: 'Report on all community outreach activities organized or participated in this semester.',
    creatorId: 'user-admin',
    assignedTo: ['user-2'],
    reportTemplateUrl: '/templates/outreach_template.docx',
    status: 'Feedback Provided',
     reports: [
      {
        id: 'report-3-1',
        userId: 'user-2',
        progressText: "Organized a 'Code for Kids' workshop. The report includes attendance and feedback.",
        reportUrl: '/uploads/user-2-outreach-report.pdf',
        submittedAt: '2024-04-05T11:30:00Z',
        comments: [
          {
            id: 'comment-3-1-1',
            userId: 'user-admin',
            text: 'Excellent initiative! The report looks great. Can we include some photos in the next college newsletter?',
            timestamp: '2024-04-06T16:20:00Z',
          },
        ],
      },
    ],
  },
];
