const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Mock data for testing
const mockRestaurants = [
  {
    id: '1',
    name: 'Italian Bistro',
    cuisine: 'Italian',
    address: '123 Main St, City',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
    averageRating: 4.5,
    reviewCount: 12,
    createdAt: new Date().toISOString()
  },
  {
    id: '2', 
    name: 'Sushi Palace',
    cuisine: 'Japanese',
    address: '456 Oak Ave, City',
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
    averageRating: 4.2,
    reviewCount: 8,
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    name: 'Burger Hub',
    cuisine: 'American',
    address: '789 Pine Rd, City',
    image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
    averageRating: 4.0,
    reviewCount: 15,
    createdAt: new Date().toISOString()
  }
];

let mockReviews = [
  {
    id: '1',
    restaurantId: '1',
    userName: 'John Doe',
    rating: 5,
    comment: 'Great food and excellent service! Will definitely come back.',
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    restaurantId: '1',
    userName: 'Jane Smith',
    rating: 4,
    comment: 'Nice atmosphere and good pasta. Service was a bit slow.',
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    restaurantId: '2',
    userName: 'Mike Johnson',
    rating: 5,
    comment: 'Best sushi in town! Fresh ingredients and great presentation.',
    createdAt: new Date().toISOString()
  }
];

// Helper function to update restaurant ratings
const updateRestaurantRating = (restaurantId) => {
  const restaurantReviews = mockReviews.filter(r => r.restaurantId === restaurantId);
  const totalRating = restaurantReviews.reduce((sum, review) => sum + review.rating, 0);
  const averageRating = restaurantReviews.length > 0 ? totalRating / restaurantReviews.length : 0;
  
  const restaurant = mockRestaurants.find(r => r.id === restaurantId);
  if (restaurant) {
    restaurant.averageRating = parseFloat(averageRating.toFixed(1));
    restaurant.reviewCount = restaurantReviews.length;
  }
};

// Initialize ratings for mock data
mockRestaurants.forEach(restaurant => {
  updateRestaurantRating(restaurant.id);
});

// ===== RESTAURANT ROUTES =====

// GET all restaurants
app.get('/api/restaurants', (req, res) => {
  try {
    console.log('GET /api/restaurants - Returning', mockRestaurants.length, 'restaurants');
    res.json(mockRestaurants);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch restaurants' });
  }
});

// GET single restaurant
app.get('/api/restaurants/:id', (req, res) => {
  try {
    const restaurant = mockRestaurants.find(r => r.id === req.params.id);
    if (!restaurant) {
      return res.status(404).json({ error: 'Restaurant not found' });
    }
    console.log('GET /api/restaurants/' + req.params.id + ' - Found:', restaurant.name);
    res.json(restaurant);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch restaurant' });
  }
});

// CREATE new restaurant
app.post('/api/restaurants', (req, res) => {
  try {
    const { name, cuisine, address, image } = req.body;
    
    if (!name || !cuisine || !address) {
      return res.status(400).json({ error: 'Name, cuisine, and address are required' });
    }

    const newRestaurant = {
      id: (mockRestaurants.length + 1).toString(),
      name,
      cuisine,
      address,
      image: image || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
      averageRating: 0,
      reviewCount: 0,
      createdAt: new Date().toISOString()
    };
    
    mockRestaurants.push(newRestaurant);
    console.log('POST /api/restaurants - Created:', newRestaurant.name);
    res.status(201).json(newRestaurant);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create restaurant' });
  }
});

// ===== REVIEW ROUTES =====

// GET reviews for a restaurant
app.get('/api/reviews/restaurant/:restaurantId', (req, res) => {
  try {
    const reviews = mockReviews.filter(r => r.restaurantId === req.params.restaurantId);
    console.log('GET /api/reviews/restaurant/' + req.params.restaurantId + ' - Returning', reviews.length, 'reviews');
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

// CREATE new review
app.post('/api/reviews', (req, res) => {
  try {
    const { restaurantId, userName, rating, comment } = req.body;
    
    // Validate input
    if (!restaurantId || !userName || !rating || !comment) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Check if restaurant exists
    const restaurant = mockRestaurants.find(r => r.id === restaurantId);
    if (!restaurant) {
      return res.status(404).json({ error: 'Restaurant not found' });
    }

    const newReview = {
      id: (mockReviews.length + 1).toString(),
      restaurantId,
      userName,
      rating: parseInt(rating),
      comment,
      createdAt: new Date().toISOString()
    };
    
    mockReviews.push(newReview);
    updateRestaurantRating(restaurantId);
    
    console.log('POST /api/reviews - Created review for restaurant:', restaurantId);
    res.status(201).json(newReview);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create review' });
  }
});

// UPDATE review
app.put('/api/reviews/:id', (req, res) => {
  try {
    const { userName, rating, comment } = req.body;
    const reviewIndex = mockReviews.findIndex(r => r.id === req.params.id);
    
    if (reviewIndex === -1) {
      return res.status(404).json({ error: 'Review not found' });
    }
    
    // Validate input
    if (!userName || !rating || !comment) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const restaurantId = mockReviews[reviewIndex].restaurantId;
    
    mockReviews[reviewIndex] = {
      ...mockReviews[reviewIndex],
      userName,
      rating: parseInt(rating),
      comment,
      updatedAt: new Date().toISOString()
    };
    
    updateRestaurantRating(restaurantId);
    
    console.log('PUT /api/reviews/' + req.params.id + ' - Updated review');
    res.json({ 
      message: 'Review updated successfully', 
      review: mockReviews[reviewIndex] 
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update review' });
  }
});

// DELETE review
app.delete('/api/reviews/:id', (req, res) => {
  try {
    const reviewIndex = mockReviews.findIndex(r => r.id === req.params.id);
    
    if (reviewIndex === -1) {
      return res.status(404).json({ error: 'Review not found' });
    }
    
    const restaurantId = mockReviews[reviewIndex].restaurantId;
    const deletedReview = mockReviews.splice(reviewIndex, 1)[0];
    
    updateRestaurantRating(restaurantId);
    
    console.log('DELETE /api/reviews/' + req.params.id + ' - Deleted review');
    res.json({ 
      message: 'Review deleted successfully',
      deletedReview: deletedReview
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete review' });
  }
});

// ===== ROOT AND HEALTH CHECK =====

// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: '🍽️ Restaurant Review API is running!',
    timestamp: new Date().toISOString(),
    endpoints: {
      restaurants: {
        get_all: 'GET /api/restaurants',
        get_one: 'GET /api/restaurants/:id',
        create: 'POST /api/restaurants'
      },
      reviews: {
        get_by_restaurant: 'GET /api/reviews/restaurant/:restaurantId',
        create: 'POST /api/reviews',
        update: 'PUT /api/reviews/:id',
        delete: 'DELETE /api/reviews/:id'
      }
    },
    stats: {
      restaurants: mockRestaurants.length,
      reviews: mockReviews.length
    }
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Handle 404 - Route not found
app.use('*', (req, res) => {
  res.status(404).json({ 
    error: 'Route not found',
    path: req.originalUrl,
    availableEndpoints: [
      'GET /',
      'GET /health',
      'GET /api/restaurants',
      'GET /api/restaurants/:id',
      'POST /api/restaurants',
      'GET /api/reviews/restaurant/:restaurantId',
      'POST /api/reviews',
      'PUT /api/reviews/:id',
      'DELETE /api/reviews/:id'
    ]
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Server Error:', error);
  res.status(500).json({ 
    error: 'Internal server error',
    message: error.message 
  });
});

// Start server
app.listen(PORT, () => {
  console.log('🚀 Restaurant Review Server Started!');
  console.log('📍 Port:', PORT);
  console.log('🌐 URL: http://localhost:' + PORT);
  console.log('📊 Mock Data:', mockRestaurants.length, 'restaurants,', mockReviews.length, 'reviews');
  console.log('🔗 Available Endpoints:');
  console.log('   GET  /api/restaurants');
  console.log('   GET  /api/restaurants/:id');
  console.log('   POST /api/restaurants');
  console.log('   GET  /api/reviews/restaurant/:restaurantId');
  console.log('   POST /api/reviews');
  console.log('   PUT  /api/reviews/:id');
  console.log('   DELETE /api/reviews/:id');
  console.log('=====================================');
});

module.exports = app;