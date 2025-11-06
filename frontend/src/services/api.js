import axios from 'axios';

// Use the correct backend URL
const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add better error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    throw error;
  }
);

// Restaurants API
export const getRestaurants = () => api.get('/restaurants');
export const getRestaurant = (id) => api.get(`/restaurants/${id}`);
export const createRestaurant = (restaurantData) => api.post('/restaurants', restaurantData);

// Reviews API
export const getReviewsByRestaurant = (restaurantId) => 
  api.get(`/reviews/restaurant/${restaurantId}`);

export const createReview = (reviewData) => api.post('/reviews', reviewData);

export const updateReview = (id, reviewData) => api.put(`/reviews/${id}`, reviewData);

export const deleteReview = (id) => api.delete(`/reviews/${id}`);

export default api;