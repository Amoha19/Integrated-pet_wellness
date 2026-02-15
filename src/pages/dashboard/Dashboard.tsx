import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Plus, Heart, Calendar, Edit, User } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Pet {
  id: string;
  name: string;
  breed: string;
  photo: string;
  dob: string;
  nextVaccination: string;
}

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [pets, setPets] = useState<Pet[]>([]);
  const [showAddPet, setShowAddPet] = useState(false);
  const [newPet, setNewPet] = useState({ name: '', breed: '', dob: '' });

  useEffect(() => {
    // Load pets from localStorage
    const savedPets = localStorage.getItem('pets');
    if (savedPets) {
      setPets(JSON.parse(savedPets));
    }
  }, []);

  const addPet = () => {
    const pet: Pet = {
      id: 'pet' + Date.now(),
      name: newPet.name,
      breed: newPet.breed,
      // 🐶 REAL DOG PHOTOS - INSTANT LOAD FROM INTERNET
      photo: `https://placedog.net/400/400?r=${Date.now()}`,
      dob: newPet.dob,
      nextVaccination: new Date(Date.now() + 30*24*60*60*1000).toISOString().split('T')[0]
    };
    const updatedPets = [...pets, pet];
    setPets(updatedPets);
    localStorage.setItem('pets', JSON.stringify(updatedPets));
    setShowAddPet(false);
    setNewPet({ name: '', breed: '', dob: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-pink-50 to-blue-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Hero Header with Pet Image */}
        <div className="relative bg-gradient-to-r from-emerald-500 to-pink-500 text-white p-8 rounded-3xl mb-12 shadow-2xl">
          <div className="absolute top-4 -right-12 w-32 h-32 bg-white/20 rounded-full animate-pulse"></div>
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 relative z-10">
            <div>
              <h1 className="text-4xl md:text-5xl font-black mb-4 drop-shadow-2xl">
                🐾 Pet Dashboard
              </h1>
              <p className="text-xl opacity-90 drop-shadow-lg">Welcome back, {user?.email}</p>
            </div>
            <img 
              src="https://placedog.net/200/200" 
              alt="Happy Pet" 
              className="w-24 h-24 lg:w-32 lg:h-32 rounded-2xl shadow-2xl ring-4 ring-white/50 animate-bounce"
            />
          </div>
        </div>

        {/* Header Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12 gap-4">
          <div className="flex gap-4">
            <Link to="/profile" className="bg-white/90 backdrop-blur-xl px-8 py-4 rounded-3xl shadow-xl hover:shadow-2xl transition-all flex items-center gap-3 text-lg font-semibold border border-white/50">
              <User className="w-5 h-5" />
              My Profile
            </Link>
            <button 
              onClick={() => setShowAddPet(true)}
              className="bg-gradient-to-r from-emerald-500 to-green-600 text-white px-8 py-4 rounded-3xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all flex items-center gap-3 text-lg font-semibold"
            >
              <Plus className="w-5 h-5" />
              Add Pet
            </button>
          </div>
          <div className="text-2xl font-bold text-emerald-600">
            {pets.length} {pets.length === 1 ? 'Pet' : 'Pets'}
          </div>
        </div>

        {/* Pets Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {pets.map((pet) => (
            <div key={pet.id} className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/50 hover:shadow-3xl hover:-translate-y-2 transition-all group overflow-hidden">
              <div className="relative mb-6">
                <img 
                  src={pet.photo} 
                  alt={pet.name}
                  className="w-full h-56 rounded-3xl object-cover group-hover:scale-105 transition-transform duration-500 shadow-2xl"
                />
                <div className="absolute top-4 right-4 bg-gradient-to-r from-emerald-500 to-green-600 text-white px-4 py-2 rounded-2xl text-sm font-bold shadow-xl">
                  🩺 Healthy
                </div>
                <div className="absolute bottom-4 left-4 bg-white/90 px-4 py-2 rounded-2xl text-sm font-semibold shadow-lg">
                  {pet.breed}
                </div>
              </div>
              
              <h3 className="text-3xl font-black text-gray-900 mb-3 text-center">{pet.name}</h3>
              
              {/* Next Vaccination */}
              <div className="bg-gradient-to-r from-yellow-100 to-orange-100 p-6 rounded-3xl mb-8 shadow-lg">
                <div className="flex items-center gap-2 text-sm text-yellow-800 font-semibold mb-2">
                  <Calendar className="w-5 h-5" />
                  Next Vaccination
                </div>
                <div className="text-2xl font-bold text-orange-600 text-center">{pet.nextVaccination}</div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button className="flex-1 bg-gradient-to-r from-emerald-500 to-green-600 text-white py-4 px-6 rounded-2xl hover:shadow-2xl hover:scale-105 transition-all font-bold text-lg shadow-xl">
                  🩺 View Records
                </button>
                <button className="p-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl hover:shadow-2xl hover:scale-105 transition-all shadow-xl">
                  <Edit className="w-6 h-6" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {pets.length === 0 && (
          <div className="text-center py-24">
            <img 
              src="https://placedog.net/300/300" 
              alt="No pets" 
              className="w-48 h-48 mx-auto rounded-3xl shadow-2xl mb-8 animate-bounce"
            />
            <h2 className="text-4xl font-black text-gray-700 mb-4">No pets yet?</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-md mx-auto">
              Add your first furry friend to start tracking their health and wellness!
            </p>
            <button 
              onClick={() => setShowAddPet(true)}
              className="bg-gradient-to-r from-emerald-500 to-green-600 text-white px-12 py-6 rounded-3xl text-xl font-bold shadow-2xl hover:shadow-3xl hover:scale-105 transition-all"
            >
              🐕 Add Your First Pet
            </button>
          </div>
        )}

        {/* Add Pet Modal */}
        {showAddPet && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-6 z-50">
            <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-10 max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-white/50">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-green-500 rounded-3xl mx-auto mb-4 shadow-xl flex items-center justify-center">
                  <Plus className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-3xl font-black text-gray-900 mb-2">Add New Pet</h2>
                <p className="text-gray-600">Register your furry family member</p>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-xl font-bold text-gray-700 mb-3">Pet Name</label>
                  <input
                    value={newPet.name}
                    onChange={(e) => setNewPet({ ...newPet, name: e.target.value })}
                    className="w-full p-5 border-2 border-gray-200 rounded-3xl focus:ring-4 focus:ring-emerald-200 focus:border-emerald-500 text-lg shadow-inner transition-all"
                    placeholder="Max, Luna, Buddy..."
                  />
                </div>
                
                <div>
                  <label className="block text-xl font-bold text-gray-700 mb-3">Breed</label>
                  <input
                    value={newPet.breed}
                    onChange={(e) => setNewPet({ ...newPet, breed: e.target.value })}
                    className="w-full p-5 border-2 border-gray-200 rounded-3xl focus:ring-4 focus:ring-emerald-200 focus:border-emerald-500 text-lg shadow-inner transition-all"
                    placeholder="Golden Retriever, Persian Cat..."
                  />
                </div>
                
                <div>
                  <label className="block text-xl font-bold text-gray-700 mb-3">Date of Birth</label>
                  <input
                    type="date"
                    value={newPet.dob}
                    onChange={(e) => setNewPet({ ...newPet, dob: e.target.value })}
                    className="w-full p-5 border-2 border-gray-200 rounded-3xl focus:ring-4 focus:ring-emerald-200 focus:border-emerald-500 text-lg shadow-inner transition-all"
                  />
                </div>
              </div>
              
              <div className="flex gap-4 mt-12 pt-8 border-t-2 border-gray-100">
                <button 
                  onClick={() => setShowAddPet(false)}
                  className="flex-1 bg-gradient-to-r from-gray-200 to-gray-300 text-gray-800 py-5 px-8 rounded-3xl font-bold text-lg hover:shadow-xl hover:scale-105 transition-all shadow-lg"
                >
                  Cancel
                </button>
                <button 
                  onClick={addPet}
                  disabled={!newPet.name || !newPet.breed || !newPet.dob}
                  className="flex-1 bg-gradient-to-r from-emerald-500 to-green-600 text-white py-5 px-8 rounded-3xl font-bold text-lg shadow-2xl hover:shadow-3xl hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  🐾 Add Pet
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
