import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { Shield, Mail, Calendar } from 'lucide-react';

export default function ProfileComplete() {
  const { user, logout } = useAuth();
  const [loading, setLoading] = useState(false);

  const completeSetup = async () => {
    setLoading(true);
    // Mock backend call
    setTimeout(() => {
      alert('Profile completed! Redirecting to dashboard...');
      window.location.href = '/dashboard';
    }, 1500);
  };

  if (!user) {
    window.location.href = '/login';
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-emerald-500 to-blue-600">
      <div className="w-full max-w-lg bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-12 border border-white/50 text-center">
        <div className="w-24 h-24 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-3xl mx-auto mb-8 shadow-2xl flex items-center justify-center">
          <Shield className="w-12 h-12 text-white" />
        </div>
        
        <h1 className="text-4xl font-black bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent mb-6">
          Complete Setup
        </h1>
        
        <div className="space-y-6 mb-10">
          <div className="flex items-center justify-center space-x-3 p-4 bg-emerald-50 rounded-2xl">
            <div className="w-12 h-12 bg-emerald-200 rounded-xl flex items-center justify-center">
              <Mail className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <h3 className="font-bold text-gray-800">✅ Email Verified</h3>
              <p className="text-sm text-gray-600">{user.email}</p>
            </div>
          </div>
          
          <div className="flex items-center justify-center space-x-3 p-4 bg-yellow-50 rounded-2xl">
            <div className="w-12 h-12 bg-yellow-200 rounded-xl flex items-center justify-center">
              <Calendar className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <h3 className="font-bold text-gray-800">⚠️ Complete Profile</h3>
              <p className="text-sm text-gray-600">Admin approved - Finish setup</p>
            </div>
          </div>
        </div>

        <button
          onClick={completeSetup}
          disabled={loading}
          className="w-full bg-gradient-to-r from-emerald-500 to-green-600 text-white font-bold py-5 px-8 rounded-2xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 shadow-lg text-xl disabled:opacity-50"
        >
          {loading ? 'Completing...' : 'Complete Profile Setup'}
        </button>

        <button
          onClick={logout}
          className="w-full mt-4 p-4 text-red-600 font-bold rounded-2xl border-2 border-red-200 hover:bg-red-50 transition-all"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
