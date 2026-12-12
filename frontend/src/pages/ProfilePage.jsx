// src/pages/ProfilePage.jsx
import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { getFavoritePlaces, removeFavoritePlace } from '../api/userApi';
import { Link } from 'react-router-dom';
import TripsSection from '../components/TripsSection';

export default function ProfilePage() {
  const { user } = useContext(AuthContext);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('trips'); // 'trips' | 'places'

  useEffect(() => {
    if (user) {
      const fetchFavorites = async () => {
        try {
          const data = await getFavoritePlaces();
          setFavorites(data.savedPlaces || []);
        } catch (error) {
          console.error("Couldn't load favorites. Actual error:", error);
        } finally {
          setLoading(false);
        }
      };
      fetchFavorites();
    } else {
      setLoading(false);
    }
  }, [user]);

  const handleRemove = async (placeId) => {
    try {
      await removeFavoritePlace(placeId);
      setFavorites((currentFavorites) =>
        currentFavorites.filter(
          (place) => place._id !== placeId && place.name !== placeId
        )
      );
    } catch (error) {
      console.error("Failed to remove favorite:", error);
      alert('Failed to remove favorite');
    }
  };

  if (loading) {
    return <p className="text-center mt-10 text-gray-600">Loading your profile...</p>;
  }

  if (!user) {
    return (
      <div className="text-center mt-10">
        <h2 className="text-2xl font-semibold mb-2">
          Please log in to see your profile.
        </h2>
        <Link to="/login" className="text-blue-500 hover:underline">
          Login here
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">
          {user.name ? `${user.name}'s Profile` : 'My Profile'}
        </h1>
        {user.email && <p className="text-sm text-gray-500 mt-1">{user.email}</p>}
      </div>

      {/* Tab Switcher */}
      <div className="flex gap-3 border-b border-gray-200 mb-6">
        <button
          onClick={() => setActiveTab('trips')}
          className={`pb-3 px-1 text-sm font-semibold border-b-2 transition ${
            activeTab === 'trips'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-800'
          }`}
        >
          My Trips & Itineraries
        </button>
        <button
          onClick={() => setActiveTab('places')}
          className={`pb-3 px-1 text-sm font-semibold border-b-2 transition ${
            activeTab === 'places'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-800'
          }`}
        >
          My Saved Places ({favorites.length})
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'trips' ? (
        <TripsSection />
      ) : (
        <div>
          {favorites.length > 0 ? (
            <div className="space-y-4">
              {favorites.map((place) => (
                <div
                  key={place._id}
                  className="bg-white p-4 rounded-xl border shadow-sm flex justify-between items-center"
                >
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {place.name}
                    </h3>
                    <p className="text-sm text-gray-600">{place.address}</p>
                    <p className="text-xs text-gray-500 capitalize mt-1">
                      {place.city}
                    </p>
                  </div>
                  <button
                    onClick={() => handleRemove(place.name)}
                    className="bg-red-500 text-white text-sm py-2 px-4 rounded-lg hover:bg-red-600 transition"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">You haven't saved any places yet!</p>
          )}
        </div>
      )}
    </div>
  );
}
