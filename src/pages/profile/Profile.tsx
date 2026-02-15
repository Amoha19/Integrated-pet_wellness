import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { User, Camera, Phone, Mail, Save, Edit3 } from 'lucide-react';

export default function Profile() {
  const { user, logout } = useAuth();
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: '',
    phone: '',
    photo: '/api/placeholder/300/300'
  });
  const [previewPhoto, setPreviewPhoto] = useState('');

  useEffect(() => {
    // Load saved profile
    const saved = localStorage.getItem('profile');
    if (saved) {
      setProfile(JSON.parse(saved));
    } else {
      setProfile({ name: user?.email || 'Pet Owner', phone: '', photo: '/api/placeholder/300/300' });
    }
  }, [user]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewPhoto(reader.result as string);
        setProfile({ ...profile, photo: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    localStorage.setItem('profile', JSON.stringify(profile));
    setEditing(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-blue-50 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-black bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent mb-4">
            My Profile
          </h1>
          <div className="flex justify-center space-x-4">
            <button onClick={() => setEditing(!editing)} className="flex items-center gap-2 bg-white px-6 py-3 rounded-2xl shadow-lg hover:shadow-xl transition-all">
              {editing ? <Save className="w-5 h-5" /> : <Edit3 className="w-5 h-5" />}
              {editing ? 'Save Changes' : 'Edit Profile'}
            </button>
            <button onClick={logout} className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-2xl shadow-lg transition-all">
              Logout
            </button>
          </div>
        </div>

        {/* Profile Card */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-10 border border-white/50">
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Photo Upload */}
            <div className="relative group">
              <div className="w-32 h-32 rounded-full overflow-hidden shadow-2xl border-4 border-white ring-4 ring-emerald-200/50">
                <img 
                  src={previewPhoto || profile.photo} 
                  alt="Profile" 
                  className="w-full h-full object-cover"
                />
              </div>
              {editing && (
                <label className="absolute -bottom-2 -right-2 bg-emerald-500 p-3 rounded-full shadow-lg cursor-pointer hover:scale-110 transition-all group-hover:bg-emerald-600">
                  <Camera className="w-6 h-6 text-white" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                </label>
              )}
            </div>

            {/* Profile Info */}
            <div className="flex-1 space-y-4">
              {editing ? (
                <>
                  <div>
                    <label className="block text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                      <User className="w-5 h-5" />
                      Full Name
                    </label>
                    <input
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-emerald-200 text-xl font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                      <Phone className="w-5 h-5" />
                      Phone Number
                    </label>
                    <input
                      value={profile.phone}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                      className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-emerald-200 text-xl"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </>
              ) : (
                <>
                  <h2 className="text-3xl font-black text-gray-900">{profile.name}</h2>
                  <div className="flex items-center gap-2 text-xl text-gray-600">
                    <Phone className="w-6 h-6" />
                    {profile.phone || 'Add phone number'}
                  </div>
                  <div className="flex items-center gap-2 text-lg text-gray-500">
                    <Mail className="w-5 h-5" />
                    {user?.email}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
