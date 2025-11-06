const express = require('express');
const router = express.Router();
const admin = require('firebase-admin');

const db = admin.firestore();

// Get reviews for a restaurant
router.get('/restaurant/:restaurantId', async (req, res) => {
  try {
    const reviewsSnapshot = await db
      .collection('reviews')
      .where('restaurantId', '==', req.params.restaurantId)
      .orderBy('createdAt', 'desc')
      .get();
    
    const reviews = [];
    reviewsSnapshot.forEach(doc => {
      reviews.push({
        id: doc.id,
        ...doc.data()
      });
    });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create review
router.post('/', async (req, res) => {
  try {
    const { restaurantId, userName, rating, comment } = req.body;
    
    // Create review
    const reviewData = {
      restaurantId,
      userName,
      rating: parseInt(rating),
      comment,
      createdAt: new Date().toISOString()
    };
    
    const reviewRef = await db.collection('reviews').add(reviewData);
    
    // Update restaurant average rating
    await updateRestaurantRating(restaurantId);
    
    res.json({ id: reviewRef.id, ...reviewData });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update review
router.put('/:id', async (req, res) => {
  try {
    const { userName, rating, comment } = req.body;
    const reviewRef = db.collection('reviews').doc(req.params.id);
    
    const reviewDoc = await reviewRef.get();
    if (!reviewDoc.exists) {
      return res.status(404).json({ error: 'Review not found' });
    }
    
    await reviewRef.update({
      userName,
      rating: parseInt(rating),
      comment,
      updatedAt: new Date().toISOString()
    });
    
    // Update restaurant average rating
    await updateRestaurantRating(reviewDoc.data().restaurantId);
    
    res.json({ message: 'Review updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete review
router.delete('/:id', async (req, res) => {
  try {
    const reviewRef = db.collection('reviews').doc(req.params.id);
    const reviewDoc = await reviewRef.get();
    
    if (!reviewDoc.exists) {
      return res.status(404).json({ error: 'Review not found' });
    }
    
    const restaurantId = reviewDoc.data().restaurantId;
    await reviewRef.delete();
    
    // Update restaurant average rating
    await updateRestaurantRating(restaurantId);
    
    res.json({ message: 'Review deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Helper function to update restaurant rating
async function updateRestaurantRating(restaurantId) {
  const reviewsSnapshot = await db
    .collection('reviews')
    .where('restaurantId', '==', restaurantId)
    .get();
  
  let totalRating = 0;
  let reviewCount = 0;
  
  reviewsSnapshot.forEach(doc => {
    totalRating += doc.data().rating;
    reviewCount++;
  });
  
  const averageRating = reviewCount > 0 ? totalRating / reviewCount : 0;
  
  await db.collection('restaurants').doc(restaurantId).update({
    averageRating: parseFloat(averageRating.toFixed(1)),
    reviewCount
  });
}

module.exports = router;