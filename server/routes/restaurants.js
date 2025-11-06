const express = require('express');
const router = express.Router();
const admin = require('firebase-admin');

// Initialize Firebase Admin
const serviceAccount = require('../config/firebase-service-account.json');
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

// Get all restaurants
router.get('/', async (req, res) => {
  try {
    const restaurantsSnapshot = await db.collection('restaurants').get();
    const restaurants = [];
    restaurantsSnapshot.forEach(doc => {
      restaurants.push({
        id: doc.id,
        ...doc.data()
      });
    });
    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single restaurant
router.get('/:id', async (req, res) => {
  try {
    const restaurantDoc = await db.collection('restaurants').doc(req.params.id).get();
    if (!restaurantDoc.exists) {
      return res.status(404).json({ error: 'Restaurant not found' });
    }
    res.json({
      id: restaurantDoc.id,
      ...restaurantDoc.data()
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create restaurant
router.post('/', async (req, res) => {
  try {
    const { name, cuisine, address, image } = req.body;
    const restaurantData = {
      name,
      cuisine,
      address,
      image: image || 'https://via.placeholder.com/400x300?text=Restaurant',
      averageRating: 0,
      reviewCount: 0,
      createdAt: new Date().toISOString()
    };
    
    const docRef = await db.collection('restaurants').add(restaurantData);
    res.json({ id: docRef.id, ...restaurantData });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;