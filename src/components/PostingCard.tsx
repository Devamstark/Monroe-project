import React from 'react';
import { Posting, UserRole } from '../types';
import { MapPin, DollarSign, Clock, Building, Edit, CheckCircle } from 'lucide-react';

interface PostingCardProps {
    posting: Posting;
    userRole: UserRole;
    onApply?: (id: string) => void;
    onEdit?: (posting: Posting) => void;
    hasApplied?: boolean;
}

export const PostingCard: React.FC<PostingCardProps> = ({
    posting,
    userRole,
    onApply,
    onEdit,
    hasApplied
}) => {
    return (
        <div className="card hover:shadow-md transition-shadow group relative border-l-4 border-l-transparent hover:border-l-blue-500">
            <div className="flex justify-between items-start mb-3">
                <div>
                    <h3 className="text-lg font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                        {posting.title}
                    </h3>
                    <div className="flex items-center gap-2 text-slate-500 text-sm mt-1">
                        <Building size={14} />
                        <span>TechCorp Inc.</span>
                        {/* Ideally we fetch company name from a joined query, simplified here */}
                    </div>
                </div>
                {userRole === 'employer' && (
                    <span className={`badge ${posting.status === 'active' ? 'badge-active' : 'badge-closed'
                        }`}>
                        {posting.status}
                    </span>
                )}
            </div>

            <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                {posting.description}
            </p>

            <div className="flex flex-wrap gap-3 text-sm text-slate-500 mb-4">
                {posting.location && (
                    <div className="flex items-center gap-1">
                        <MapPin size={14} /> {posting.location}
                    </div>
                )}
                {posting.salary_range && (
                    <div className="flex items-center gap-1">
                        <DollarSign size={14} /> {posting.salary_range}
                    </div>
                )}
                <div className="flex items-center gap-1">
                    <Clock size={14} /> Full-time
                </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end">
                {userRole === 'employer' ? (
                    <button
                        onClick={() => onEdit?.(posting)}
                        className="text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded text-sm font-medium flex items-center gap-2 transition-colors"
                    >
                        <Edit size={14} /> Edit Posting
                    </button>
                ) : (
                    hasApplied ? (
                        <span className="text-green-600 px-3 py-1.5 text-sm font-medium flex items-center gap-2">
                            <CheckCircle size={14} /> Applied
                        </span>
                    ) : (
                        <button
                            onClick={() => onApply?.(posting.id)}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded text-sm font-medium transition-colors"
                        >
                            Apply Now
                        </button>
                    )
                )}
            </div>
        </div>
    );
};
