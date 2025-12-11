import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { reactionsAPI } from '../services/api';

const REACTION_EMOJIS = {
  laugh: '😂',
  robot: '🤖',
  think: '🤔',
  love: '❤️',
  wow: '😲',
};

export default function MemeCard({ meme, onDelete, onEdit, showActions = false }) {
  const { isAuthenticated } = useContext(AuthContext);
  const [reactionCounts, setReactionCounts] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReactions = async () => {
      try {
        const response = await reactionsAPI.getReactionCounts(meme.id);
        setReactionCounts(response.data);
      } catch (error) {
        console.error('Error fetching reaction counts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchReactions();
  }, [meme.id]);

  const handleReaction = async (reactionType) => {
    if (!isAuthenticated) {
      alert('Please login to react');
      return;
    }

    try {
      await reactionsAPI.addReaction(meme.id, reactionType);
      setReactionCounts(prev => ({
        ...prev,
        [reactionType]: (prev[reactionType] || 0) + 1,
      }));
    } catch (error) {
      console.error('Error adding reaction:', error);
    }
  };

  const totalReactions = Object.values(reactionCounts).reduce((a, b) => a + b, 0);

  return (
    <div className="meme-card">
      <div className="overflow-hidden rounded-lg">
        <img
          src={meme.image_url}
          alt={meme.title}
          className="w-full h-48 sm:h-64 object-cover hover:scale-110 transition-transform"
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2">
          {meme.title}
        </h3>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mb-3 line-clamp-2">
          {meme.caption}
        </p>

        <div className="flex justify-between items-center mb-3">
          <span className="text-xs sm:text-sm px-3 py-1 bg-primary text-white rounded-full">
            {meme.category}
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            By {meme.username}
          </span>
        </div>

        {/* Reactions */}
        <div className="flex justify-between items-center py-3 border-t border-gray-300 dark:border-gray-600">
          <div className="flex gap-2">
            {Object.entries(REACTION_EMOJIS).map(([type, emoji]) => (
              <button
                key={type}
                onClick={() => handleReaction(type)}
                className="hover:scale-125 transition-transform text-lg"
                title={type}
              >
                {emoji}
                {reactionCounts[type] > 0 && (
                  <span className="text-xs ml-1">{reactionCounts[type]}</span>
                )}
              </button>
            ))}
          </div>
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {totalReactions} reactions
          </span>
        </div>

        {/* Actions */}
        {showActions && (
          <div className="flex gap-2 mt-4 pt-3 border-t border-gray-300 dark:border-gray-600">
            <button
              onClick={() => onEdit(meme)}
              className="flex-1 btn-outline text-primary hover:bg-primary hover:text-white text-sm"
            >
              <i className="fas fa-edit mr-2"></i>
              Edit
            </button>
            <button
              onClick={() => onDelete(meme.id)}
              className="flex-1 btn-outline text-red-500 hover:bg-red-500 hover:text-white text-sm"
            >
              <i className="fas fa-trash mr-2"></i>
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
