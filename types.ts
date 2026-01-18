export enum UserRole {
  STUDENT = 'Student',
  EMPLOYER = 'Employer',
  ADMIN = 'Career Services Admin',
  FACULTY = 'Faculty Coordinator'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar: string;
  // Student specific fields
  major?: string;
  gpa?: number;
  skills?: string[];
  resumeText?: string; // Simplified for AI analysis context
}

export enum InternshipStatus {
  OPEN = 'Open',
  FILLED = 'Filled',
  CLOSED = 'Closed'
}

export interface Internship {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Paid' | 'Unpaid' | 'Stipend';
  description: string;
  requiredSkills: string[];
  status: InternshipStatus;
  applicants: number;
  postedDate: string;
}

export enum ApplicationStatus {
  PENDING_EMPLOYER = 'Pending Employer Review',
  PENDING_FACULTY = 'Pending Faculty Approval',
  APPROVED = 'Approved',
  REJECTED = 'Rejected',
  COMPLETED = 'Internship Completed'
}

export interface Application {
  id: string;
  internshipId: string;
  studentId: string;
  status: ApplicationStatus;
  submittedDate: string;
  hoursLogged: number;
}
