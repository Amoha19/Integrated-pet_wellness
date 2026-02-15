import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ProfileComplete from './pages/profile/ProfileComplete';
import Dashboard from './pages/dashboard/Dashboard';
import Profile from './pages/profile/Profile';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { canAccess, loading } = useAuth();
  if (loading) return <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-emerald-500 to-blue-600">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
  </div>;
  return canAccess ? <>{children}</> : <Navigate to="/profile-complete" />;
}

function AppContent() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-blue-50">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile-complete" element={<ProfileComplete />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>
      </div>
    </Router>
  );
}


function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
