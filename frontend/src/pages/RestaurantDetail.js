import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Spinner, Alert } from 'react-bootstrap';
import { getRestaurant, getReviewsByRestaurant, deleteReview } from '../services/api';

const RestaurantDetail = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    fetchRestaurantData();
  }, [id]);

  const fetchRestaurantData = async () => {
    try {
      const [restaurantResponse, reviewsResponse] = await Promise.all([
        getRestaurant(id),
        getReviewsByRestaurant(id)
      ]);
      setRestaurant(restaurantResponse.data);
      setReviews(reviewsResponse.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch restaurant data');
      console.error('Error fetching restaurant:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      setDeletingId(reviewId);
      try {
        await deleteReview(reviewId);
        // Remove the review from local state
        setReviews(reviews.filter(review => review.id !== reviewId));
        
        // Refetch restaurant to update average rating
        const restaurantResponse = await getRestaurant(id);
        setRestaurant(restaurantResponse.data);
        
        setError('');
      } catch (err) {
        const errorMessage = err.response?.data?.error || err.message || 'Failed to delete review';
        setError(errorMessage);
        console.error('Delete error:', err);
      } finally {
        setDeletingId(null);
      }
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} className={i <= rating ? 'text-warning' : 'text-muted'}>
          ★
        </span>
      );
    }
    return stars;
  };

  if (loading) {
    return (
      <Container className="text-center">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </Container>
    );
  }

  if (!restaurant) {
    return (
      <Container>
        <Alert variant="danger">Restaurant not found</Alert>
        <Button as={Link} to="/restaurants">Back to Restaurants</Button>
      </Container>
    );
  }

  return (
    <Container>
      <Row className="mb-4">
        <Col>
          <Button as={Link} to="/restaurants" variant="outline-secondary" className="mb-3">
            ← Back to Restaurants
          </Button>
          
          {error && (
            <Alert variant="danger" dismissible onClose={() => setError('')}>
              {error}
            </Alert>
          )}

          <Card>
            <Row className="g-0">
              <Col md={4}>
                <Card.Img 
                  src={restaurant.image} 
                  style={{ height: '300px', objectFit: 'cover' }}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x300?text=Restaurant+Image';
                  }}
                />
              </Col>
              <Col md={8}>
                <Card.Body>
                  <Card.Title className="h3">{restaurant.name}</Card.Title>
                  <Card.Text>
                    <strong>Cuisine:</strong> {restaurant.cuisine}<br/>
                    <strong>Address:</strong> {restaurant.address}<br/>
                    <strong>Overall Rating:</strong> {renderStars(restaurant.averageRating)} 
                    ({restaurant.averageRating.toFixed(1)})<br/>
                    <strong>Total Reviews:</strong> {restaurant.reviewCount}
                  </Card.Text>
                  <Button 
                    as={Link} 
                    to={`/add-review/${id}`}
                    variant="success"
                  >
                    Write a Review
                  </Button>
                </Card.Body>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col>
          <h4>Reviews ({reviews.length})</h4>
          
          {reviews.length === 0 ? (
            <Card>
              <Card.Body className="text-center">
                <p>No reviews yet. Be the first to write one!</p>
                <Button as={Link} to={`/add-review/${id}`} variant="success">
                  Write First Review
                </Button>
              </Card.Body>
            </Card>
          ) : (
            reviews.map(review => (
              <Card key={review.id} className="mb-3">
                <Card.Body>
                  <Row>
                    <Col>
                      <div className="d-flex justify-content-between align-items-start">
                        <div>
                          <h6>{review.userName}</h6>
                          <div>
                            {renderStars(review.rating)}
                            <span className="ms-2 text-muted">
                              {new Date(review.createdAt).toLocaleDateString()}
                              {review.updatedAt && ' (edited)'}
                            </span>
                          </div>
                        </div>
                        <div>
                          <Button
                            as={Link}
                            to={`/add-review/${id}?edit=${review.id}`}
                            variant="outline-primary"
                            size="sm"
                            className="me-2"
                          >
                            Edit
                          </Button>
                          <Button
                            variant="outline-danger"
                            size="sm"
                            onClick={() => handleDeleteReview(review.id)}
                            disabled={deletingId === review.id}
                          >
                            {deletingId === review.id ? 'Deleting...' : 'Delete'}
                          </Button>
                        </div>
                      </div>
                      <p className="mt-2 mb-0">{review.comment}</p>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            ))
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default RestaurantDetail;