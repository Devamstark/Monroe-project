import { supabase } from './supabase';

export const seedUsers = async () => {
    const users = [
        { email: 'admin@admin.com', password: 'password123', role: 'sys_admin', name: 'System Admin' },
        { email: 'career@monroe.edu', password: 'password123', role: 'admin', name: 'Career Services' },
        { email: 'student@student.com', password: 'password123', role: 'student', name: 'Jane S. Student' },
        { email: 'employer@employer.com', password: 'password123', role: 'employer', name: 'Tech Corp Recruiter' },
        { email: 'faculty@monroe.edu', password: 'password123', role: 'faculty', name: 'Dr. Faculty' }
    ];

    const results = [];

    for (const user of users) {
        try {
            // 1. Try to sign in to see if exists
            const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
                email: user.email,
                password: user.password
            });

            if (!signInError && signInData.session) {
                results.push({ email: user.email, status: 'Already exists' });
                await supabase.auth.signOut();
                continue;
            }

            // 2. If not, sign up
            const { data, error } = await supabase.auth.signUp({
                email: user.email,
                password: user.password,
                options: {
                    data: {
                        full_name: user.name,
                        role: user.role
                    }
                }
            });

            if (error) {
                results.push({ email: user.email, status: `Error: ${error.message}` });
            } else {
                results.push({ email: user.email, status: 'Created' });
                // Sign out immediately so we can create the next one
                await supabase.auth.signOut();
            }
        } catch (err: any) {
            results.push({ email: user.email, status: `Failed: ${err.message}` });
        }
    }

    return results;
};
