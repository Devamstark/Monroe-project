export type UserRole = 'student' | 'employer' | 'faculty' | 'admin' | 'sys_admin';

export interface User {
    id: string;
    email: string;
    full_name: string;
    role: UserRole;
    department?: string;
    company_name?: string;
    created_at: string;
}

export interface Posting {
    id: string;
    employer_id: string;
    title: string;
    description: string;
    requirements?: string;
    location?: string;
    salary_range?: string;
    status: 'draft' | 'active' | 'closed' | 'filled';
    created_at: string;
}

export interface Application {
    id: string;
    student_id: string;
    posting_id: string;
    status: 'pending' | 'reviewing' | 'interview' | 'offer' | 'accepted' | 'rejected' | 'completed';
    resume_url?: string;
    cover_letter?: string;
    submitted_at: string;
}

export interface Log {
    id: string;
    actor_id: string;
    action: string;
    entity_type: string;
    details: any;
    timestamp: string;
}
