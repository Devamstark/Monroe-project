import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Briefcase,
    Users,
    FileText,
    Settings,
    LogOut,
    Clock,
    ShieldCheck,
    Activity
} from 'lucide-react';
import clsx from 'clsx'; // Assuming clsx is installed or I'll use template literals

// Simple clsx replacement if not installed, but I should have installed it or just use strings
function cn(...classes: (string | undefined | null | false)[]) {
    return classes.filter(Boolean).join(' ');
}

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { user, signOut } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    const handleSignOut = async () => {
        localStorage.removeItem('demo_mode'); // Clear demo flag
        await signOut();
        navigate('/login');
    };

    if (!user) return null;

    const NavItem = ({ to, icon: Icon, label }: { to: string, icon: any, label: string }) => (
        <Link
            to={to}
            className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                location.pathname === to
                    ? "bg-white/10 text-white font-medium"
                    : "text-blue-100 hover:bg-white/5 hover:text-white"
            )}
        >
            <Icon size={20} />
            <span>{label}</span>
        </Link>
    );

    return (
        <div className="dashboard-grid font-sans">
            {/* Sidebar */}
            <aside className="sidebar flex flex-col h-screen sticky top-0 overflow-y-auto w-64 bg-slate-900 border-r border-slate-800">
                <div className="p-6 mb-4">
                    <div className="flex items-center gap-3 text-white mb-1">
                        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-900/50">
                            <span className="font-bold text-xl">M</span>
                        </div>
                        <div>
                            <h1 className="text-lg font-bold leading-none m-0">MICSP</h1>
                            <p className="text-xs text-slate-400 m-0">Career Portal</p>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 px-3 space-y-1">
                    <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 mt-4">Platform</p>

                    <NavItem to="/" icon={LayoutDashboard} label="Dashboard" />

                    {user.role === 'student' && (
                        <>
                            <NavItem to="/internships" icon={Briefcase} label="Find Internships" />
                            <NavItem to="/my-applications" icon={FileText} label="My Applications" />
                            <NavItem to="/hours" icon={Clock} label="Log Hours" />
                        </>
                    )}

                    {user.role === 'employer' && (
                        <>
                            <NavItem to="/postings" icon={Briefcase} label="My Postings" />
                            <NavItem to="/candidates" icon={Users} label="Candidates" />
                        </>
                    )}

                    {user.role === 'faculty' && (
                        <>
                            <NavItem to="/approvals" icon={ShieldCheck} label="Approvals" />
                            <NavItem to="/students" icon={Users} label="My Students" />
                        </>
                    )}

                    {(user.role === 'admin' || user.role === 'sys_admin') && (
                        <>
                            <NavItem to="/admin/users" icon={Users} label="User Management" />
                            <NavItem to="/admin/postings" icon={Briefcase} label="All Postings" />
                            <NavItem to="/admin/activity" icon={Activity} label="Activity Logs" />
                        </>
                    )}

                    <NavItem to="/profile" icon={Settings} label="Settings" />
                </nav>

                <div className="p-4 border-t border-slate-800 mt-auto">
                    <div className="flex items-center gap-3 px-2 mb-4">
                        <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold">
                            {user.full_name?.charAt(0) || 'U'}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-medium text-white truncate">{user.full_name}</p>
                            <p className="text-xs text-slate-400 capitalize truncate">{user.role}</p>
                        </div>
                    </div>
                    <button
                        onClick={handleSignOut}
                        className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:bg-red-950/30 rounded-lg transition-colors"
                    >
                        <LogOut size={16} />
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="main-content bg-slate-50 min-h-screen">
                <div className="max-w-6xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
};
