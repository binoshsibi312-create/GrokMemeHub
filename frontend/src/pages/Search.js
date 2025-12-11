import React, { useState } from 'react';
import { memesAPI } from '../services/api';
import MemeCard from '../components/MemeCard';

export default function Search() {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');
  const [memes, setMemes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  const categories = ['AI', 'Grok', 'xAI', 'Futuristic'];

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim() && !category) {
      setError('Please enter a search term or select a category');
      return;
    }

    try {
      setLoading(true);
      setError('');
      const response = await memesAPI.getAllMemes(1, category, searchTerm, 'created_at');
      setMemes(response.data.memes || []);
      setSearched(true);
    } catch (err) {
      setError('Failed to search memes');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setCategory('');
    setMemes([]);
    setSearched(false);
    setError('');
  };

  return (
    <div className="min-h-screen bg-light dark:bg-gray-900 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl sm:text-4xl font-bold mb-8 dark:text-white">
          <i className="fas fa-search mr-3 text-primary"></i>
          Search Memes
        </h1>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="mb-8">
          <div className="card p-6 space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2 dark:text-white">
                Keywords
              </label>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by title or caption..."
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 dark:text-white">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="input-field"
              >
                <option value="">All Categories</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 btn-primary"
              >
                <i className="fas fa-search mr-2"></i>
                Search
              </button>
              <button
                type="button"
                onClick={handleClearFilters}
                className="flex-1 btn-outline"
              >
                <i className="fas fa-redo mr-2"></i>
                Clear
              </button>
            </div>
          </div>
        </form>

        {/* Results */}
        {error && (
          <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg mb-6">
            {error}
          </div>
        )}

        {loading && (
          <div className="text-center py-12">
            <i className="fas fa-spinner fa-spin text-4xl text-primary mb-4"></i>
            <p className="text-gray-600 dark:text-gray-400">Searching memes...</p>
          </div>
        )}

        {searched && !loading && memes.length === 0 && (
          <div className="text-center py-12">
            <i className="fas fa-inbox text-4xl text-gray-400 mb-4"></i>
            <p className="text-gray-600 dark:text-gray-400">No memes found matching your search</p>
          </div>
        )}

        {memes.length > 0 && (
          <>
            <div className="mb-4">
              <p className="text-gray-600 dark:text-gray-400">
                Found <span className="font-bold text-primary">{memes.length}</span> meme(s)
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {memes.map(meme => (
                <MemeCard key={meme.id} meme={meme} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
