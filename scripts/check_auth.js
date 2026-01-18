
import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';

// Manual env parsing
const envContent = fs.readFileSync(path.resolve('.env.local'), 'utf-8');
const env = {};
envContent.split('\n').forEach(line => {
    const [key, value] = line.split('=');
    if (key && value) env[key.trim()] = value.trim();
});

const supabase = createClient(env.VITE_SUPABASE_URL, env.VITE_SUPABASE_ANON_KEY);

async function testAuth() {
    console.log('Testing connection to:', env.VITE_SUPABASE_URL);

    const users = [
        { email: 'admin@admin.com', password: 'password123', role: 'sys_admin', name: 'System Admin' },
        { email: 'student@student.com', password: 'password123', role: 'student', name: 'Jane S. Student' },
        { email: 'employer@employer.com', password: 'password123', role: 'employer', name: 'Tech Corp Recruiter' },
        { email: 'faculty@monroe.edu', password: 'password123', role: 'faculty', name: 'Dr. Faculty' }
    ];

    for (const u of users) {
        console.log(`\n--- Processing ${u.email} ---`);
        // Try Login
        const { data: loginData, error: loginError } = await supabase.auth.signInWithPassword({
            email: u.email,
            password: u.password
        });

        if (!loginError && loginData.session) {
            console.log('✅ User already exists and can log in.');
            continue;
        }

        if (loginError && !loginError.message.includes('Invalid login credentials')) {
            console.log(`❌ Login Error: ${loginError.message}`);
            // Continue to try creation anyway
        }

        // Try SignUp
        console.log(`User not active. Attempting creation...`);
        const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
            email: u.email,
            password: u.password,
            options: { data: { role: u.role, full_name: u.name } }
        });

        if (signUpError) {
            console.error('❌ Creation Failed:', signUpError.message);
        } else {
            console.log('✅ User created.');
            if (signUpData.user && !signUpData.session) {
                console.warn('⚠️  WARNING: User created but session is null. EMAIL CONFIRMATION IS LIKELY ENABLED.');
                console.warn('   PLEASE DISABLE "Confirm Email" in Supabase Dashboard > Authentication > Providers > Email');
            }
        }
    }
}

testAuth();
