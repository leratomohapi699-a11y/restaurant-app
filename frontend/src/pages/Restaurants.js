import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Spinner, Alert, Badge } from 'react-bootstrap';
import { getRestaurants } from '../services/api';

const Restaurants = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const response = await getRestaurants();
      setRestaurants(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch restaurants. Make sure the backend server is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  // High-quality restaurant images
  const restaurantImages = {
    'Italian Bistro': 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
    'Sushi Palace': 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
    'Burger Hub': 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
    'default': 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80'
  };

  const getRestaurantImage = (restaurantName) => {
    return restaurantImages[restaurantName] || restaurantImages.default;
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span 
          key={i} 
          style={{ 
            color: i <= rating ? '#ffc107' : '#ddd',
            fontSize: '1.2em',
            marginRight: '2px'
          }}
        >
          ★
        </span>
      );
    }
    return stars;
  };

  const getCuisineColor = (cuisine) => {
    const colors = {
      'Italian': '#e74c3c',
      'Japanese': '#3498db',
      'American': '#2ecc71',
      'Mexican': '#f39c12',
      'Chinese': '#9b59b6',
      'Indian': '#e67e22',
      'French': '#1abc9c',
      'Thai': '#d35400'
    };
    return colors[cuisine] || '#7f8c8d';
  };

  // Inline styles
  const styles = {
    page: {
      padding: '2rem 0',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      minHeight: '100vh'
    },
    pageHeader: {
      background: 'white',
      padding: '3rem 2rem',
      borderRadius: '20px',
      boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
      marginBottom: '3rem',
      textAlign: 'center'
    },
    restaurantCard: {
      borderRadius: '20px',
      overflow: 'hidden',
      transition: 'all 0.3s ease',
      background: 'white',
      border: 'none',
      height: '100%'
    },
    cardImageContainer: {
      position: 'relative',
      height: '250px',
      overflow: 'hidden'
    },
    restaurantImage: {
      height: '100%',
      objectFit: 'cover',
      transition: 'transform 0.3s ease'
    },
    cardOverlay: {
      position: 'absolute',
      top: '15px',
      left: '15px'
    },
    cuisineBadge: {
      fontWeight: '600',
      padding: '0.5rem 1rem',
      borderRadius: '25px',
      border: '2px solid',
      backgroundColor: 'rgba(255,255,255,0.9)'
    },
    addressSection: {
      padding: '0.75rem',
      background: '#f8f9fa',
      borderRadius: '10px',
      borderLeft: '4px solid #3498db'
    },
    actionButton: {
      borderRadius: '12px',
      padding: '0.75rem 1rem',
      fontWeight: '600',
      transition: 'all 0.3s ease'
    },
    emptyState: {
      background: 'white',
      padding: '4rem 2rem',
      borderRadius: '20px',
      boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
      textAlign: 'center'
    }
  };

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" variant="primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
        <p className="mt-3 text-muted">Loading restaurants...</p>
      </Container>
    );
  }

  return (
    <Container style={styles.page}>
      {/* Header Section */}
      <Row className="mb-5">
        <Col>
          <div style={styles.pageHeader}>
            <h1 className="display-4 fw-bold text-dark mb-3">🍽️ Discover Restaurants</h1>
            <p className="lead text-muted">Explore amazing dining experiences in your area</p>
            <Button 
              as={Link} 
              to="/add-restaurant" 
              variant="success" 
              size="lg"
              className="mt-3 px-4 py-2"
            >
              + Add New Restaurant
            </Button>
          </div>
        </Col>
      </Row>

      {error && (
        <Alert variant="danger" className="text-center">
          {error}
          <div className="mt-2">
            <Button variant="outline-danger" size="sm" onClick={fetchRestaurants}>
              🔄 Retry
            </Button>
          </div>
        </Alert>
      )}

      {/* Restaurants Grid */}
      <Row className="g-4">
        {restaurants.map(restaurant => (
          <Col xl={4} lg={6} md={6} key={restaurant.id} className="mb-4">
            <Card 
              style={styles.restaurantCard}
              className="shadow-sm"
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
              }}
            >
              {/* Restaurant Image */}
              <div style={styles.cardImageContainer}>
                <Card.Img 
                  variant="top" 
                  src={getRestaurantImage(restaurant.name)}
                  style={styles.restaurantImage}
                  onError={(e) => {
                    e.target.src = restaurantImages.default;
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'scale(1.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'scale(1)';
                  }}
                />
                <div style={styles.cardOverlay}>
                  <Badge 
                    style={{
                      ...styles.cuisineBadge,
                      borderColor: getCuisineColor(restaurant.cuisine)
                    }}
                  >
                    {restaurant.cuisine}
                  </Badge>
                </div>
              </div>

              <Card.Body className="d-flex flex-column p-4">
                {/* Restaurant Name */}
                <Card.Title className="h5 fw-bold text-dark mb-2">
                  {restaurant.name}
                </Card.Title>

                {/* Rating Section */}
                <div className="rating-section mb-3">
                  <div className="stars mb-1">
                    {renderStars(restaurant.averageRating)}
                    <span className="rating-value ms-2 fw-bold text-dark">
                      {restaurant.averageRating.toFixed(1)}
                    </span>
                  </div>
                  <small className="text-muted">
                    {restaurant.reviewCount} review{restaurant.reviewCount !== 1 ? 's' : ''}
                  </small>
                </div>

                {/* Address */}
                <div style={styles.addressSection} className="mb-3">
                  <div className="d-flex align-items-start">
                    <span className="location-icon me-2">📍</span>
                    <small className="text-muted flex-grow-1">
                      {restaurant.address}
                    </small>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="action-buttons mt-auto">
                  <div className="d-grid gap-2">
                    <Button 
                      as={Link} 
                      to={`/restaurants/${restaurant.id}`}
                      variant="primary" 
                      style={styles.actionButton}
                      className="view-details-btn"
                      onMouseEnter={(e) => {
                        e.target.style.transform = 'translateY(-2px)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'translateY(0)';
                      }}
                    >
                      👀 View Details
                    </Button>
                    <Button 
                      as={Link} 
                      to={`/add-review/${restaurant.id}`}
                      variant="outline-success"
                      style={styles.actionButton}
                      onMouseEnter={(e) => {
                        e.target.style.transform = 'translateY(-2px)';
                        e.target.style.background = '#28a745';
                        e.target.style.color = 'white';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'translateY(0)';
                        e.target.style.background = 'transparent';
                        e.target.style.color = '#28a745';
                      }}
                    >
                      ✍️ Write Review
                    </Button>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {restaurants.length === 0 && !loading && !error && (
        <Row>
          <Col className="text-center py-5">
            <div style={styles.emptyState}>
              <div className="empty-icon mb-3" style={{ fontSize: '4rem' }}>🍽️</div>
              <h4 className="text-muted">No restaurants found</h4>
              <p className="text-muted mb-4">Be the first to add a restaurant to our platform!</p>
              <Button as={Link} to="/add-restaurant" variant="success" size="lg">
                Add Your First Restaurant
              </Button>
            </div>
          </Col>
        </Row>
      )}
    </Container>
  );
};

export default Restaurants;