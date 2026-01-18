import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Postings } from './pages/Postings';

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                    <Route path="/login" element={<Login />} />

                    <Route element={<ProtectedRoute />}>
                        <Route element={<Layout><Dashboard /></Layout>} path="/" />
                        <Route element={<Layout><Postings /></Layout>} path="/postings" />
                        <Route element={<Layout><Postings /></Layout>} path="/internships" />
                        {/* <Route element={<Layout><Applications /></Layout>} path="/my-applications" /> */}
                        {/* <Route element={<Layout><AdminUsers /></Layout>} path="/admin/users" /> */}
                        {/* Catch all for now redirects to dashboard */}
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Route>
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
