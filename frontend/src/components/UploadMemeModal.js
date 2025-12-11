import React, { useState } from 'react';
import { memesAPI } from '../services/api';

const CATEGORIES = ['AI', 'Grok', 'xAI', 'Futuristic'];

export default function UploadMemeModal({ onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    title: '',
    caption: '',
    category: 'AI',
    image_url: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.title.trim() || !formData.caption.trim()) {
      setError('Title and caption are required');
      return;
    }

    if (formData.caption.length > 140) {
      setError('Caption must be 140 characters or less');
      return;
    }

    try {
      setLoading(true);
      await memesAPI.createMeme(
        formData.title,
        formData.caption,
        formData.category,
        formData.image_url
      );
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload meme');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="card w-full max-w-md max-h-96 overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b border-gray-300 dark:border-gray-600">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Upload Meme</h2>
          <button
            onClick={onClose}
            className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-2xl"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold mb-2 dark:text-white">
              Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter meme title"
              className="input-field"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 dark:text-white">
              Caption ({formData.caption.length}/140) *
            </label>
            <textarea
              name="caption"
              value={formData.caption}
              onChange={handleChange}
              placeholder="Enter caption (max 140 characters)"
              maxLength="140"
              rows="3"
              className="input-field"
              required
            ></textarea>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 dark:text-white">
              Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="input-field"
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 dark:text-white">
              Image URL
            </label>
            <input
              type="url"
              name="image_url"
              value={formData.image_url}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg (optional)"
              className="input-field"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Leave empty for a placeholder image
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="flex-1 btn-outline"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 btn-primary disabled:opacity-50"
            >
              {loading ? (
                <>
                  <i className="fas fa-spinner fa-spin mr-2"></i>
                  Uploading...
                </>
              ) : (
                <>
                  <i className="fas fa-upload mr-2"></i>
                  Upload
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
