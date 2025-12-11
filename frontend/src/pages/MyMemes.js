import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { memesAPI } from '../services/api';
import MemeCard from '../components/MemeCard';
import UploadMemeModal from '../components/UploadMemeModal';
import EditMemeModal from '../components/EditMemeModal';

export default function MyMemes() {
  const { user } = useContext(AuthContext);
  const [memes, setMemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingMeme, setEditingMeme] = useState(null);

  useEffect(() => {
    fetchUserMemes();
  }, [user]);

  const fetchUserMemes = async () => {
    try {
      setLoading(true);
      const response = await memesAPI.getUserMemes(user.id);
      setMemes(response.data);
      setError('');
    } catch (err) {
      setError('Failed to load your memes');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (memeId) => {
    if (!window.confirm('Are you sure you want to delete this meme?')) return;

    try {
      await memesAPI.deleteMeme(memeId);
      setMemes(memes.filter(m => m.id !== memeId));
    } catch (err) {
      alert('Failed to delete meme');
      console.error(err);
    }
  };

  const handleEdit = (meme) => {
    setEditingMeme(meme);
    setShowEditModal(true);
  };

  const handleMemeUpdated = () => {
    setShowEditModal(false);
    setEditingMeme(null);
    fetchUserMemes();
  };

  const handleMemeCreated = () => {
    setShowUploadModal(false);
    fetchUserMemes();
  };

  return (
    <div className="min-h-screen bg-light dark:bg-gray-900 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold dark:text-white">
            <i className="fas fa-images mr-3 text-primary"></i>
            My Memes Collection
          </h1>
          <button
            onClick={() => setShowUploadModal(true)}
            className="btn-primary"
          >
            <i className="fas fa-plus mr-2"></i>
            New Meme
          </button>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <i className="fas fa-spinner fa-spin text-4xl text-primary mb-4"></i>
            <p className="text-gray-600 dark:text-gray-400">Loading your memes...</p>
          </div>
        ) : error ? (
          <div className="text-center py-12 text-red-500">
            <p>{error}</p>
          </div>
        ) : memes.length === 0 ? (
          <div className="text-center py-12">
            <i className="fas fa-inbox text-4xl text-gray-400 mb-4"></i>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              You haven't uploaded any memes yet
            </p>
            <button
              onClick={() => setShowUploadModal(true)}
              className="btn-primary"
            >
              <i className="fas fa-cloud-upload-alt mr-2"></i>
              Upload Your First Meme
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {memes.map(meme => (
              <MemeCard
                key={meme.id}
                meme={meme}
                showActions={true}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            ))}
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <UploadMemeModal
          onClose={() => setShowUploadModal(false)}
          onSuccess={handleMemeCreated}
        />
      )}

      {/* Edit Modal */}
      {showEditModal && editingMeme && (
        <EditMemeModal
          meme={editingMeme}
          onClose={() => setShowEditModal(false)}
          onSuccess={handleMemeUpdated}
        />
      )}
    </div>
  );
}
