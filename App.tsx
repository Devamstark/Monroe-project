import React, { useState } from 'react';
import Layout from './components/Layout';
import StudentView from './components/StudentView';
import AdminView from './components/AdminView';
import { UserRole } from './types';
import { MOCK_USERS } from './constants';

const App: React.FC = () => {
  // Demo State: Manage who is "logged in" and which view is active
  const [currentUser, setCurrentUser] = useState(MOCK_USERS[0]); // Default to Student
  const [currentView, setCurrentView] = useState('student-dash');

  const handleRoleSwitch = (role: UserRole) => {
    const user = MOCK_USERS.find(u => u.role === role);
    if (user) {
      setCurrentUser(user);
      // Reset view to default for that role
      if (role === UserRole.STUDENT) setCurrentView('student-dash');
      else setCurrentView('admin-dash');
    }
  };

  const renderContent = () => {
    switch (currentUser.role) {
      case UserRole.STUDENT:
        return <StudentView currentUser={currentUser} />;
      case UserRole.ADMIN:
      case UserRole.FACULTY:
        return <AdminView currentUser={currentUser} />;
      case UserRole.EMPLOYER:
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-slate-700">Employer Portal</h2>
                <p className="text-slate-500 mt-2">Create postings and review applicants.</p>
                <div className="mt-8 p-6 bg-white max-w-md mx-auto rounded-lg border border-slate-200">
                    <p className="text-sm text-slate-400 italic">Employer specific views are similar to Student/Admin views but focused on "My Jobs" and "Applicant Lists". For this demo, please switch to Student or Faculty view.</p>
                </div>
            </div>
        );
      default:
        return <div>Unknown Role</div>;
    }
  };

  return (
    <div className="relative">
      {/* Demo Control Panel - Sticky at top right */}
      <div className="fixed top-4 right-4 z-50 bg-white p-2 rounded-lg shadow-xl border border-slate-200 flex flex-col space-y-2 opacity-90 hover:opacity-100 transition-opacity">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider text-center">Demo Controls</span>
        <div className="flex space-x-1">
          <button 
            onClick={() => handleRoleSwitch(UserRole.STUDENT)}
            className={`px-3 py-1 text-xs rounded border ${currentUser.role === UserRole.STUDENT ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-50 text-slate-600 border-slate-200'}`}
          >
            Student
          </button>
          <button 
             onClick={() => handleRoleSwitch(UserRole.FACULTY)}
             className={`px-3 py-1 text-xs rounded border ${currentUser.role === UserRole.FACULTY ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-50 text-slate-600 border-slate-200'}`}
          >
            Faculty
          </button>
           <button 
             onClick={() => handleRoleSwitch(UserRole.EMPLOYER)}
             className={`px-3 py-1 text-xs rounded border ${currentUser.role === UserRole.EMPLOYER ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-50 text-slate-600 border-slate-200'}`}
          >
            Employer
          </button>
        </div>
      </div>

      <Layout 
        currentUser={currentUser} 
        currentView={currentView} 
        onNavigate={setCurrentView}
      >
        {renderContent()}
      </Layout>
    </div>
  );
};

export default App;
