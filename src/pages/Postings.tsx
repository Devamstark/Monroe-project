import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';
import { Posting } from '../types';
import { PostingCard } from '../components/PostingCard';
import { Search, Plus } from 'lucide-react';

export const Postings: React.FC = () => {
    const { user } = useAuth();
    const [postings, setPostings] = useState<Posting[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchPostings();
    }, [user]);

    const fetchPostings = async () => {
        try {
            let query = supabase.from('postings').select('*');

            if (user?.role === 'employer') {
                query = query.eq('employer_id', user.id);
            } else if (user?.role === 'student') {
                query = query.eq('status', 'active');
            }

            const { data, error } = await query;
            if (error) throw error;
            setPostings(data || []);
        } catch (error) {
            // Silent error for demo
            console.log(error);
            setPostings([]);
        } finally {
            setLoading(false);
        }
    };

    const handleCreatePosting = () => alert("Create Posting Feature Coming Soon");
    const handleApply = (id: string) => alert(`Applied to ${id}`);

    const filtered = postings.filter(p =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-slate-800">
                    {user?.role === 'employer' ? 'My Postings' : 'Internships'}
                </h1>
                {user?.role === 'employer' && (
                    <button onClick={handleCreatePosting} className="btn btn-primary">
                        <Plus size={18} className="mr-2" /> Create
                    </button>
                )}
            </div>

            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input
                    type="text"
                    placeholder="Search..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
            </div>

            {loading ? <div>Loading...</div> : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.length > 0 ? filtered.map(post => (
                        <PostingCard
                            key={post.id}
                            posting={post}
                            userRole={user?.role || 'student'}
                            onApply={handleApply}
                        />
                    )) : <div className="p-4">No postings found. check database connection.</div>}
                </div>
            )}
        </div>
    );
};
