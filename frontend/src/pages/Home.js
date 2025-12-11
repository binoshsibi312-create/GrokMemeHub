import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { memesAPI } from '../services/api';
import MemeCard from '../components/MemeCard';
import UploadMemeModal from '../components/UploadMemeModal';
import { getLocation } from '../utils/geolocation';
import { authAPI } from '../services/api';

export default function Home() {
  const { isAuthenticated } = useContext(AuthContext);
  const [memes, setMemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('created_at');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [page, setPage] = useState(1);

  const categories = ['AI', 'Grok', 'xAI', 'Futuristic'];

  useEffect(() => {
    requestLocation();
    fetchMemes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory, sortBy, page]);

  const requestLocation = async () => {
    if (!isAuthenticated) return;
    
    try {
      const location = await getLocation();
      await authAPI.updateLocation(location.lat, location.long);
    } catch (error) {
      console.log('Location access denied or unavailable');
    }
  };

  const fetchMemes = async () => {
    try {
      setLoading(true);
      const response = await memesAPI.getAllMemes(page, selectedCategory, '', sortBy);
      setMemes(response.data.memes || []);
      setError('');
    } catch (err) {
      setError('Failed to load memes');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleMemeCreated = () => {
    setShowUploadModal(false);
    fetchMemes();
  };

  return (
    <div className="min-h-screen bg-light dark:bg-gray-900">
      {/* Hero Section with Background Image */}
      <div 
        className="bg-gradient-to-r from-primary/85 via-secondary/85 to-primary/85 text-white py-16 sm:py-24 relative overflow-hidden"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'overlay'
        }}
      >
        <div className="max-w-6xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-3xl sm:text-5xl font-bold mb-4 drop-shadow-lg">Welcome to GrokMemeHub</h1>
          <p className="text-lg sm:text-xl mb-8 max-w-2xl mx-auto drop-shadow-lg">
            The ultimate platform for AI-generated memes, brainstorming, and laughter. Share fresh ideas wrapped in hilarious memes!
          </p>
          
          {/* Audio Player */}
          <div className="mb-8 max-w-2xl mx-auto">
            <div className="bg-black/40 backdrop-blur-sm rounded-lg p-4 shadow-lg">
              <p className="text-sm mb-2 font-semibold">🎵 Vibe with us</p>
              <audio controls className="w-full">
                <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg" />
                Your browser does not support the audio element.
              </audio>
            </div>
          </div>
          
          {/* Video Content */}
          <div className="mb-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4 drop-shadow-lg">Discover AI Meme Magic ✨</h2>
            <div className="aspect-video rounded-lg overflow-hidden shadow-xl border-4 border-white/20">
              <video 
                width="100%" 
                height="100%" 
                controls
                poster="https://images.unsplash.com/photo-1579546069798-f0e9d7cf0f6f?w=800&q=80"
                className="w-full h-full bg-black"
              >
                <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>

          {isAuthenticated && (
            <button
              onClick={() => setShowUploadModal(true)}
              className="btn-primary bg-white text-primary hover:bg-gray-200"
            >
              <i className="fas fa-cloud-upload-alt mr-2"></i>
              Upload Your Meme
            </button>
          )}
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-white dark:bg-dark shadow-md py-6">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            {/* Category Filter */}
            <div className="flex gap-2 flex-wrap justify-center">
              <button
                onClick={() => setSelectedCategory('')}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  selectedCategory === ''
                    ? 'bg-primary text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-primary hover:text-white'
                }`}
              >
                All
              </button>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                    selectedCategory === cat
                      ? 'bg-primary text-white'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-primary hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Sort Filter */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input-field"
            >
              <option value="created_at">Latest</option>
              <option value="trending">Trending</option>
            </select>
          </div>
        </div>
      </div>

      {/* Memes Grid */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {loading ? (
          <div className="text-center py-12">
            <i className="fas fa-spinner fa-spin text-4xl text-primary mb-4"></i>
            <p className="text-gray-600 dark:text-gray-400">Loading memes...</p>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <div className="text-red-500 mb-4">
              <i className="fas fa-exclamation-circle text-4xl mb-2"></i>
              <p>{error}</p>
            </div>
          </div>
        ) : memes.length === 0 ? (
          <div className="text-center py-12">
            <i className="fas fa-inbox text-4xl text-gray-400 mb-4"></i>
            <p className="text-gray-600 dark:text-gray-400">No memes yet. Be the first to upload!</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {memes.map(meme => (
                <MemeCard
                  key={meme.id}
                  meme={meme}
                  onMemeUpdated={fetchMemes}
                  onMemeDeleted={fetchMemes}
                />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center gap-4 mt-12">
              <button
                onClick={() => setPage(Math.max(1, page - 1))}
                disabled={page === 1}
                className="px-6 py-2 bg-primary text-white rounded-lg disabled:opacity-50 hover:opacity-90"
              >
                Previous
              </button>
              <span className="px-6 py-2 text-gray-600 dark:text-gray-400">
                Page {page}
              </span>
              <button
                onClick={() => setPage(page + 1)}
                className="px-6 py-2 bg-primary text-white rounded-lg hover:opacity-90"
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <UploadMemeModal
          onClose={() => setShowUploadModal(false)}
          onSuccess={handleMemeCreated}
        />
      )}
    </div>
  );
}
