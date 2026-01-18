import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { ShieldCheck } from 'lucide-react';

export const Login: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const { error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (error) throw error;
            navigate('/');
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleSignUpDemo = async () => {
        // For demo purposes, we might want a quick way to create users or just show a message
        alert("For this demo, please use the provided test accounts or register via Supabase if enabled.");
    };

    return (
        <div className="min-h-screen bg-slate-100 flex flex-col justify-center items-center p-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden animate-fade-in">
                <div className="bg-blue-600 p-8 text-center">
                    <div className="mx-auto w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4 backdrop-blur-sm">
                        <ShieldCheck className="text-white w-10 h-10" />
                    </div>
                    <h1 className="text-2xl font-bold text-white mb-2">Welcome Back</h1>
                    <p className="text-blue-100 text-sm">Monroe Internship & Career Services Portal</p>
                </div>

                <div className="p-8">
                    <form onSubmit={handleLogin} className="space-y-6">
                        {error && (
                            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm border border-red-100">
                                {error}
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                placeholder="you@monroecollege.edu"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                placeholder="••••••••"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Signing in...' : 'Sign In'}
                        </button>
                    </form>

                    <div className="mt-4 pt-4 border-t border-slate-100">
                        <button
                            type="button"
                            onClick={async () => {
                                if (!confirm("Create demo users? (Admin, Student, Employer)")) return;
                                setLoading(true);
                                try {
                                    const { seedUsers } = await import('../lib/seed');
                                    const res = await seedUsers();
                                    const success = res.every(r => r.status.includes('Created') || r.status.includes('exists'));
                                    if (success) {
                                        alert("Success! Users created/verified. Try logging in.");
                                    } else {
                                        alert("Some failures: " + JSON.stringify(res));
                                    }
                                } catch (e: any) {
                                    alert("Critical Error: " + e.message);
                                } finally {
                                    setLoading(false);
                                }
                            }}
                            className="w-full py-2 px-4 bg-slate-100 hover:bg-slate-200 text-slate-600 font-medium rounded-lg text-sm transition-colors mb-2"
                        >
                            ⚡ Setup Demo Data
                        </button>
                    </div>

                    <div className="mt-6 text-center">
                        <p className="text-sm text-slate-500">
                            Don't have an account?{' '}
                            <button onClick={handleSignUpDemo} className="text-blue-600 font-medium hover:underline">
                                Contact Admin
                            </button>
                        </p>
                    </div>

                    {/* Offline Bypass for Demo */}
                    <div className="mt-2 text-center border-t pt-2">
                        <p className="text-xs text-slate-400 mb-2">Having connection issues?</p>
                        <button
                            onClick={() => (window as any).mockLogin('student')}
                            className="bg-purple-100 text-purple-700 px-3 py-1 rounded text-xs font-medium hover:bg-purple-200 transition-colors"
                        >
                            Enter Offline Demo Mode
                        </button>
                    </div>
                </div>
            </div>

            <p className="mt-8 text-xs text-slate-400">
                © 2026 Monroe University Capstone Project
            </p>
        </div>
    );
};
