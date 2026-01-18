import { User, UserRole, Internship, InternshipStatus, Application, ApplicationStatus } from './types';

// Mock Users
export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: 'Alex Rivera',
    role: UserRole.STUDENT,
    avatar: 'https://picsum.photos/id/1011/200/200',
    major: 'Computer Information Systems',
    gpa: 3.8,
    skills: ['React', 'Python', 'Data Analysis', 'SQL'],
    resumeText: "Alex Rivera is a motivated CIS student with a 3.8 GPA. Experience in web development using React and database management with SQL. Seeking an internship in software engineering or data analytics. Completed capstone project on cloud inventory management."
  },
  {
    id: 'u2',
    name: 'Sarah Chen',
    role: UserRole.ADMIN,
    avatar: 'https://picsum.photos/id/1027/200/200'
  },
  {
    id: 'u3',
    name: 'TechFlow Solutions',
    role: UserRole.EMPLOYER,
    avatar: 'https://picsum.photos/id/1033/200/200'
  },
  {
    id: 'u4',
    name: 'Dr. Marcus Webb',
    role: UserRole.FACULTY,
    avatar: 'https://picsum.photos/id/1048/200/200'
  }
];

// Mock Internships
export const MOCK_INTERNSHIPS: Internship[] = [
  {
    id: 'i1',
    title: 'Junior Web Developer Intern',
    company: 'TechFlow Solutions',
    location: 'New Rochelle, NY (Hybrid)',
    type: 'Paid',
    description: 'Assist with frontend development using React and TypeScript. Participate in agile sprints and code reviews.',
    requiredSkills: ['React', 'JavaScript', 'Git'],
    status: InternshipStatus.OPEN,
    applicants: 12,
    postedDate: '2023-10-15'
  },
  {
    id: 'i2',
    title: 'Data Analyst Intern',
    company: 'Monroe Analytics Group',
    location: 'Bronx, NY',
    type: 'Stipend',
    description: 'Analyze student outcome data, clean datasets, and generate visualizations using Python and Tableau.',
    requiredSkills: ['Python', 'Excel', 'Statistics'],
    status: InternshipStatus.OPEN,
    applicants: 8,
    postedDate: '2023-10-20'
  },
  {
    id: 'i3',
    title: 'IT Support Specialist',
    company: 'City Hospital',
    location: 'New York, NY',
    type: 'Paid',
    description: 'Provide level 1 IT support for hospital staff. Hardware troubleshooting and network configuration.',
    requiredSkills: ['Networking', 'Windows OS', 'Customer Service'],
    status: InternshipStatus.FILLED,
    applicants: 25,
    postedDate: '2023-09-01'
  }
];

// Mock Applications
export const MOCK_APPLICATIONS: Application[] = [
  {
    id: 'a1',
    internshipId: 'i1',
    studentId: 'u1',
    status: ApplicationStatus.PENDING_FACULTY,
    submittedDate: '2023-10-25',
    hoursLogged: 0
  }
];
