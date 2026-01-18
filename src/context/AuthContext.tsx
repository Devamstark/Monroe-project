import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Session, User as SupabaseUser } from '@supabase/supabase-js';
import { User, UserRole } from '../types';

interface AuthContextType {
    session: Session | null;
    user: User | null;
    role: UserRole | null;
    loading: boolean;
    signOut: () => Promise<void>;
    mockLogin: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextType>({
    session: null,
    user: null,
    role: null,
    loading: true,
    signOut: async () => { },
    mockLogin: () => { },
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [session, setSession] = useState<Session | null>(null);
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check active session
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
            if (session?.user) fetchUserProfile(session.user);
            else setLoading(false);
        });

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
            if (session?.user) fetchUserProfile(session.user);
            else {
                setUser(null);
                setLoading(false);
            }
        });

        return () => subscription.unsubscribe();
    }, []);

    const fetchUserProfile = async (authUser: SupabaseUser) => {
        try {
            const { data, error } = await supabase
                .from('users')
                .select('*')
                .eq('id', authUser.id)
                .single();

            if (error) {
                console.warn("DB Profile missing, falling back to Auth Metadata", error.message);
                setUser({
                    id: authUser.id,
                    email: authUser.email!,
                    full_name: authUser.user_metadata?.full_name || 'User',
                    role: (authUser.user_metadata?.role as UserRole) || 'student',
                    created_at: new Date().toISOString()
                });
            } else {
                setUser(data);
            }
        } catch (error) {
            console.error('Error fetching user profile:', error);
        } finally {
            setLoading(false);
        }
    };

    // @ts-ignore
    const mockLogin = (role: UserRole) => {
        const u = {
            id: 'mock',
            email: `${role}@demo.com`,
            full_name: 'Demo User',
            role,
            created_at: new Date().toISOString()
        };
        setUser(u);
        setSession({ user: u, access_token: 'mock' } as any);
        // FORCE loading to false immediately
        setLoading(false);
        // Persist simple flag
        localStorage.setItem('demo_mode', role);
    };

    // Auto-login on reload if flag exists
    useEffect(() => {
        const demoRole = localStorage.getItem('demo_mode');
        if (demoRole) {
            mockLogin(demoRole as UserRole);
        }
    }, []);

    // Expose mockLogin to window for debug
    // @ts-ignore
    window.mockLogin = mockLogin;

    const signOut = async () => {
        await supabase.auth.signOut();
    };

    return (
        <AuthContext.Provider value={{ session, user, role: user?.role || null, loading, signOut, mockLogin }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
