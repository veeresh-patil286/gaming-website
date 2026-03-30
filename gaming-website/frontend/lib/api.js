import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request Interceptor - Add auth token
api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor - Handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/auth/login?expired=true';
      }
    }
    
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  profile: () => api.get('/auth/profile'),
  logout: () => api.post('/auth/logout')
};

// Games API
export const gamesAPI = {
  leaderboard: (params) => api.get('/games/leaderboard', { params }),
  dailyBonus: () => api.post('/games/daily-bonus'),
  stats: () => api.get('/games/stats'),
  recentGames: () => api.get('/games/recent-games')
};

// Ludo API
export const ludoAPI = {
  createRoom: (data) => api.post('/ludo/create-room', data),
  getRoom: (roomCode) => api.get(`/ludo/room/${roomCode}`),
  joinRoom: (roomCode) => api.post(`/ludo/room/${roomCode}/join`),
  startGame: (roomCode) => api.post(`/ludo/room/${roomCode}/start`)
};

// Cricket API
export const cricketAPI = {
  upcoming: (params) => api.get('/cricket/upcoming', { params }),
  all: (params) => api.get('/cricket', { params }),
  predict: (matchId, data) => api.post(`/cricket/${matchId}/predict`, data),
  myPredictions: () => api.get('/cricket/my-predictions'),
  match: (matchId) => api.get(`/cricket/${matchId}`)
};

// Admin API
export const adminAPI = {
  analytics: () => api.get('/admin/analytics'),
  users: (params) => api.get('/admin/users', { params }),
  createMatch: (data) => api.post('/admin/cricket-match', data)
};

// Default export for custom requests
export const customAPI = api;

export default api;