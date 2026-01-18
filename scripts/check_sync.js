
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

async function checkSync() {
    const email = 'student@student.com';
    console.log(`Checking status for ${email}...`);

    // 1. Check Auth (Does account exist?)
    // We can't query auth.users directly from client, but we can try to sign in
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password: 'password123'
    });

    if (authError) {
        console.error('❌ Auth Error (Login failed):', authError.message);
        return;
    }

    const userId = authData.user.id;
    console.log('✅ Auth Login Successful. User ID:', userId);

    // 2. Check Public Profile (Does database record exist?)
    const { data: profile, error: profileError } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single();

    if (profileError) {
        console.error('❌ Public Profile Error:', profileError.message);
        console.log('\nDIAGNOSIS: The user exists in Supabase Auth, but NOT in the "users" table.');
        console.log('This is why you are stuck on the login screen.');
        console.log('YOU MUST RUN THE SQL "INSERT" COMMAND TO FIX THIS.');
    } else {
        console.log('✅ Public Profile Found:', profile);
        console.log('Database seems correct. The issue might be in the React App code.');
    }
}

checkSync();
