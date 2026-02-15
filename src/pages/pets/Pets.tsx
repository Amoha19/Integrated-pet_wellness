import React from 'react';
import { Link } from 'react-router-dom';

const Pets = () => {
  const pets = [
    {
      name: 'Max',
      breed: 'Golden Retriever',
      image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=300&h=300&fit=crop',
      age: 2,
      weight: '25kg'
    },
    {
      name: 'Luna',
      breed: 'Persian Cat',
      image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=300&h=300&fit=crop',
      age: 1,
      weight: '4kg'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-pink-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <Link to="/dashboard" className="text-3xl hover:scale-110 transition-all">←</Link>
          <h1 className="text-5xl font-black bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            My Pets
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pets.map((pet, index) => (
            <div key={index} className="group bg-white rounded-3xl shadow-2xl hover:shadow-3xl transition-all overflow-hidden">
              <img 
                src={pet.image} 
                alt={pet.name}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="p-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-2">{pet.name}</h3>
                <p className="text-xl text-gray-600 mb-4">{pet.breed}</p>
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-500 mb-6">
                  <div>🐾 Age: {pet.age}y</div>
                  <div>⚖️ {pet.weight}</div>
                </div>
                <button className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-4 rounded-2xl font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
                  View Health Records
                </button>
              </div>
            </div>
          ))}
          
          {/* Add Pet Button */}
          <div className="bg-gradient-to-br from-pink-500 to-rose-500 text-white rounded-3xl shadow-2xl hover:shadow-3xl hover:scale-105 transition-all p-8 flex flex-col items-center justify-center group">
            <div className="w-24 h-24 bg-white/20 rounded-3xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-all">
              <span className="text-4xl">🐕</span>
            </div>
            <h3 className="text-2xl font-bold mb-4">Add New Pet</h3>
            <p className="opacity-90 mb-8">Register your furry friend</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pets;
