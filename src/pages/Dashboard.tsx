import React from 'react';
import { useAuth } from '../context/AuthContext';
import {
    Briefcase,
    Users,
    FileCheck,
    Clock,
    TrendingUp,
    AlertCircle
} from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, color, subtext }: any) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-start justify-between">
        <div>
            <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
            <h3 className="text-3xl font-bold text-slate-800">{value}</h3>
            {subtext && <p className="text-xs text-green-600 mt-2 flex items-center gap-1"><TrendingUp size={12} /> {subtext}</p>}
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
            <Icon className="text-white" size={24} />
        </div>
    </div>
);

export const Dashboard: React.FC = () => {
    const { user } = useAuth();
    const role = user?.role;

    // Placeholder data - would normally fetch from Supabase
    // In a real implementation, we would use useEffect to fetch these stats based on the role

    const renderStudentDashboard = () => (
        <div className="animate-fade-in space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard title="Active Applications" value="3" icon={Briefcase} color="bg-blue-500" subtext="1 Pending Review" />
                <StatCard title="Hours Logged" value="124" icon={Clock} color="bg-emerald-500" subtext="Target: 150" />
                <StatCard title="Profile Completeness" value="85%" icon={Users} color="bg-purple-500" subtext="Add Resume" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="card">
                    <h3 className="text-lg font-bold mb-4">Recent Applications</h3>
                    <div className="space-y-4">
                        {[1, 2, 3].map((_, i) => (
                            <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                                <div>
                                    <p className="font-medium text-slate-800">Software Intern</p>
                                    <p className="text-sm text-slate-500">TechCorp Inc.</p>
                                </div>
                                <span className="badge badge-pending">Pending</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="card bg-gradient-to-br from-blue-600 to-blue-800 text-white border-none">
                    <h3 className="text-lg font-bold mb-2">Next Steps</h3>
                    <p className="opacity-90 mb-4">You are close to completing your internship requirements. Don't forget to submit your weekly log by Friday.</p>
                    <button className="bg-white text-blue-700 px-4 py-2 rounded-lg font-medium text-sm hover:bg-blue-50 transition-colors">
                        Log Hours Now
                    </button>
                </div>
            </div>
        </div>
    );

    const renderEmployerDashboard = () => (
        <div className="animate-fade-in space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-slate-800">Employer Overview</h2>
                <button className="btn btn-primary">+ Post Internship</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard title="Active Postings" value="2" icon={Briefcase} color="bg-blue-600" />
                <StatCard title="Total Candidates" value="15" icon={Users} color="bg-indigo-600" subtext="+4 this week" />
                <StatCard title="Action Required" value="3" icon={AlertCircle} color="bg-amber-500" subtext="Evaluations pending" />
            </div>

            <div className="card">
                <h3 className="text-lg font-bold mb-4">Candidates Pipeline</h3>
                <table className="w-full text-left text-sm">
                    <thead>
                        <tr className="text-slate-500 border-b border-slate-100">
                            <th className="pb-3 text-left">Candidate</th>
                            <th className="pb-3 text-left">Applied For</th>
                            <th className="pb-3 text-left">Date</th>
                            <th className="pb-3 text-right">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {[1, 2, 3, 4].map((_, i) => (
                            <tr key={i} className="border-b border-slate-50 last:border-none hover:bg-slate-50">
                                <td className="py-3 font-medium">Student Name {i + 1}</td>
                                <td className="py-3 text-slate-600">Frontend Dev</td>
                                <td className="py-3 text-slate-500">Jan {10 + i}, 2026</td>
                                <td className="py-3 text-right"><span className="badge badge-active">Reviewing</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );

    const renderFacultyDashboard = () => (
        <div className="animate-fade-in space-y-6">
            <h2 className="text-2xl font-bold text-slate-800">Faculty Coordinator</h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard title="Assigned Students" value="45" icon={Users} color="bg-teal-600" />
                <StatCard title="Pending Approvals" value="8" icon={FileCheck} color="bg-orange-500" />
                <StatCard title="At Risk" value="2" icon={AlertCircle} color="bg-red-500" />
                <StatCard title="Completion Rate" value="78%" icon={TrendingUp} color="bg-blue-500" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="col-span-2 card">
                    <h3 className="text-lg font-bold mb-4">Approval Queue</h3>
                    {/* List would go here */}
                    <div className="p-4 bg-slate-50 rounded border border-slate-100 text-center text-slate-500">
                        No urgend approvals pending.
                    </div>
                </div>
                <div className="card">
                    <h3 className="text-lg font-bold mb-4">Notifications</h3>
                    <ul className="space-y-3 text-sm">
                        <li className="flex gap-2">
                            <span className="w-2 h-2 rounded-full bg-blue-500 mt-1.5"></span>
                            <span className="text-slate-600">New internship request from <strong>John Doe</strong></span>
                        </li>
                        <li className="flex gap-2">
                            <span className="w-2 h-2 rounded-full bg-red-500 mt-1.5"></span>
                            <span className="text-slate-600"><strong>Sarah Smith</strong> is behind on hours</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );

    if (role === 'student') return renderStudentDashboard();
    if (role === 'employer') return renderEmployerDashboard();
    if (role === 'faculty') return renderFacultyDashboard();
    if (role === 'admin' || role === 'sys_admin') return (
        <div className="text-center p-10">
            <h2 className="text-2xl font-bold mb-2">Admin Dashboard</h2>
            <p className="text-slate-500">Please select a module from the sidebar to manage the system.</p>
        </div>
    );

    return <div className="p-10">Unknown Role. Please contact support.</div>;
};
