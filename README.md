# Monroe Internship & Career Services Portal (MICSP)

A comprehensive capstone project designed to streamline the internship and career services process for Monroe University students, faculty, and employer partners.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Status](https://img.shields.io/badge/status-Development-orange.svg)

## 🚀 Features

- **Role-Based Access Control**: Tailored dashboards for Students, Employers, Faculty, and Admins.
- **Internship Tracking**: Students can log hours, submit reports, and track application status.
- **Employer Portal**: Partners can post opportunities and review candidate applications.
- **Faculty Oversight**: Professors can approve hours and monitor student progress.
- **Offline Demo Mode**: Includes a robust demo mode for presentation purposes without backend dependency.

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, TypeScript
- **Styling**: Tailwind CSS, Lucide Icons
- **Backend**: Supabase (Auth, Database, RLS)
- **Deployment**: Ready for Vercel/Netlify

## 📦 Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/micsp.git
   cd micsp
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Setup:**
   Create a `.env.local` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Run Locally:**
   ```bash
   npm run dev
   ```

## ⚡ Demo Mode

If you do not have a Supabase backend connected, you can use the **Offline Demo Mode**:
1. Go to the Login Page.
2. Click **"Enter Offline Demo Mode"**.
3. You will be logged in as a Student automatically.

## 📝 Capstone Details

- **University**: Monroe University
- **Project Type**: Senior Capstone
- **Year**: 2026

---
*Built with ❤️ for the Monroe University Community.*
