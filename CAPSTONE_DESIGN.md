# Monroe Internship & Career Services Portal (MICSP)
## Capstone Design Document

### 1. System Overview
The **Monroe Internship & Career Services Portal (MICSP)** is a centralized web-based platform designed to streamline the internship management process for students, employers, faculty, and career services administrators at Monroe University. The system replaces fragmented manual processes with a unified digital ecosystem that handles internship postings, student applications, approval workflows, hour tracking, and evaluations.

**Objective:**
To facilitate the professional development of students by providing a seamless interface for finding and managing internships, while offering robust tools for university staff to monitor compliance and engagement.

**Core Value Proposition:**
- **For Students:** Centralized access to opportunities and simplified reporting.
- **For Employers:** Direct channel to recruit talent and manage postings.
- **For Faculty:** Efficient oversight of student progress and approval workflows.
- **For Admin:** Comprehensive system monitoring and user management.

---

### 2. Architecture Diagram

The system follows a **Modern Single-Page Application (SPA)** architecture, leveraging **Supabase** as a Backend-as-a-Service (BaaS) to minimize infrastructure overhead while ensuring scalability and security.

```text
+---------------------------------------------------------------+
|                      Client Layer (Browser)                   |
|  [ React SPA (Vite) ]                                         |
|  - Auth Context       - Dashboard Components                  |
|  - Role-Based Routes  - Real-time Subscriptions               |
+------------------------------+--------------------------------+
                               | HTTPS / WSS
                               v
+---------------------------------------------------------------+
|                      Supabase Integration                     |
+------------------------------+--------------------------------+
|  [ Authentication ]          |  [ API Gateway (PostgREST) ]   |
|  - JWT Issues                |  - JSON over HTTP              |
|  - OAuth / Email             |  - Auto-generated from SQL     |
+------------------------------+--------------------------------+
                               |
+------------------------------+--------------------------------+
|                   Database Layer (PostgreSQL)                 |
+---------------------------------------------------------------+
|  [ Public Tables ]           |  [ Security ]                  |
|  - users, postings           |  - Row Level Security (RLS)    |
|  - applications              |  - Role-based Policies         |
|  - logs, docs                |                                |
+------------------------------+--------------------------------+
|  [ Storage Bucket ]                                           |
|  - Resumes, Evaluations                                       |
+---------------------------------------------------------------+
```

---

### 3. Database Schema

The database is normalized and built on PostgreSQL.

**Key Tables:**

*   **users**: Extension of `auth.users`, stores profile data and roles.
*   **internship_postings**: Jobs listed by employers.
*   **applications**: Link table between students and postings.
*   **internship_hours**: Weekly logs submitted by students.
*   **approvals**: Audit trail for faculty/admin overrides.
*   **activity_logs**: Immutable system events.

*(See `supabase/schema.sql` for full DDL)*

---

### 4. Role-Based RLS Policies

Security is enforced at the database layer using Postgres Row Level Security (RLS).

| Role | Access Scope |
| :--- | :--- |
| **Student** | **Read:** All active postings. Own data. <br> **Write:** Own profile, applications, hours. |
| **Employer** | **Read:** Own postings, applicants to own jobs. <br> **Write:** Create/Edit own postings, Assessments. |
| **Faculty** | **Read:** Assigned students, related postings. <br> **Write:** Approve/Deny requests, Reviews. |
| **Career Admin** | **Read:** All system data (except system logs). <br> **Write:** Approve Employers, Manage overall data. |
| **Sys Admin** | **Read:** ALL data including Activity Logs. <br> **Read-Only:** No data mutation (strict audit compliance). |

---

### 5. API & Data Access Logic

The system utilizes **Supabase Client (supabase-js)** for direct database interaction. There is no middle-tier backend server; specific business logic requiring privileges beyond the user's scope is handled via **PostgreSQL Database Functions (RPC)** or careful RLS policy design.

**Pattern:**
1.  **Auth**: Client authenticates via `supabase.auth`.
2.  **Token**: JWT is sent with every request.
3.  **Query**: `supabase.from('table').select('*')`
4.  **Validation**: Postgres checks `auth.uid()` against RLS policies.
5.  **Response**: Data returned or 403 Forbidden.

---

### 6. Dashboard Layouts

All dashboards share a common **Layout Shell** containing:
*   **Sidebar Navigation**: Context-aware links based on Role.
*   **Top Bar**: User profile, Notifications, Theme Toggle.
*   **Main Content Area**: Dynamic view.

**Specific Role Layouts:**

*   **Student Dashboard**:
    *   *Widgets*: "Active Applications", "Hours Logged This Week", "Pending Approvals".
    *   *Quick Actions*: "Search Internships", "Log Hours".

*   **Employer Dashboard**:
    *   *Widgets*: "Active Postings", "New Applicants", "Evaluation Due".
    *   *Table*: Recent Applicants with status.

*   **Faculty Dashboard**:
    *   *Widgets*: "Pending Approvals", "Students At Risk" (low hours).
    *   *List*: Assigned Student Internships.

*   **Admin Dashboard**:
    *   *Metrics*: Total Placements, Active Employers, Pending Verifications.
    *   *Feed*: Recent System Activity.

---

### 7. Key User Workflows

**Workflow A: Student Applies for Internship**
1.  Student logs in -> Navigate to "Search Internships".
2.  Filters by industry/location -> Clicks "Apply".
3.  System checks for existing Resume -> Student confirms/uploads.
4.  `applications` record created with status `pending`.
5.  Employer receives notification (Dashboard update).

**Workflow B: Faculty Approves Internship**
1.  Faculty logs in -> Sees "Pending Approval" badge.
2.  Views "Approval/Request Queue".
3.  Reviews Job Description and Student Profile.
4.  Clicks "Approve" -> System updates `applications` status to `approved`.
5.  System generates initial `internship_record` for tracking.
6.  Action logged in `activity_logs`.

---

### 8. Admin Activity Monitoring

**The "Black Box" Audit Log:**
*   **Target Table**: `activity_logs`
*   **Fields**: `id`, `actor_id`, `action_type` (LOGIN, CREATE, UPDATE, DELETE), `target_table`, `target_uid`, `metadata` (JSON dump of prev/new values), `ip_address`, `timestamp`.
*   **Immutability**: RLS policy allows `INSERT` for authenticated users (via trigger) but `DELETE/UPDATE` is denied for ALL roles (even Admin).
*   **Visibility**: Only System Admin and Career Admin can query this table.

---

### 9. Deployment Notes (Supabase)

1.  **Project Creation**: Create new project in Supabase Dashboard.
2.  **Environment Variables**:
    *   `VITE_SUPABASE_URL`: Project URL.
    *   `VITE_SUPABASE_ANON_KEY`: Public API Key.
3.  **Database Setup**:
    *   Run `supabase/schema.sql` in SQL Editor.
    *   Enable Storage buckets for `resumes` and `documents`.
4.  **Auth Configuration**:
    *   Enable Email/Password provider.
    *   Disable "Confirm Email" for development/demo ease.
5.  **Hosting**:
    *   Build frontend: `npm run build`.
    *   Deploy `dist/` folder to Netlify, Vercel, or Supabase Hosting.

---

### 10. Demo Script (Final Presentation)

**Phase 1: Setup (1 min)**
*   "Good morning. We present MICSP."
*   Show Landing Page.
*   "We will demonstrate the lifecycle of an internship."

**Phase 2: The Employer (2 mins)**
*   Log in as **Employer**.
*   Create a new Internship Posting ("Software Intern at TechCorp").
*   Show it appear on the dashboard.

**Phase 3: The Student (2 mins)**
*   Log in as **Student**.
*   Browse -> Find "TechCorp" -> Apply.
*   Upload Resume (Simulated).
*   Go to "My Internships" -> See "Pending" status.

**Phase 4: The Faculty & Admin (2 mins)**
*   Log in as **Faculty**.
*   Approve the internship.
*   Log in as **System Admin**.
*   Show the **Activity Log** proving the Faculty's approval was recorded. "This ensures compliance and auditability."

**Phase 5: Conclusion**
*   "MICSP streamlines the process, increases visibility, and ensures data integrity."
