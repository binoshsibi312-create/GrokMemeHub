import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth endpoints
export const authAPI = {
  register: (username, email, password, confirmPassword) =>
    api.post('/auth/register', { username, email, password, confirmPassword }),
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
  updateLocation: (location_lat, location_long) =>
    api.post('/auth/update-location', { location_lat, location_long }),
  getProfile: () =>
    api.get('/auth/profile'),
};

// Memes endpoints
export const memesAPI = {
  getAllMemes: (page = 1, category = '', search = '', sort = 'created_at') =>
    api.get('/memes', { params: { page, category, search, sort } }),
  getTrendingMemes: (limit = 10) =>
    api.get('/memes/trending', { params: { limit } }),
  getMeme: (id) =>
    api.get(`/memes/${id}`),
  createMeme: (title, caption, category, image_url) =>
    api.post('/memes', { title, caption, category, image_url }),
  updateMeme: (id, title, caption, category) =>
    api.put(`/memes/${id}`, { title, caption, category }),
  deleteMeme: (id) =>
    api.delete(`/memes/${id}`),
  getUserMemes: (userId) =>
    api.get(`/memes/user/${userId}`),
};

// Reactions endpoints
export const reactionsAPI = {
  addReaction: (meme_id, reaction_type) =>
    api.post('/reactions', { meme_id, reaction_type }),
  getReactions: (meme_id) =>
    api.get(`/reactions/meme/${meme_id}`),
  getReactionCounts: (meme_id) =>
    api.get(`/reactions/count/${meme_id}`),
  deleteReaction: (id) =>
    api.delete(`/reactions/${id}`),
  getUserReactions: (userId) =>
    api.get(`/reactions/user/${userId}`),
};

export default api;
