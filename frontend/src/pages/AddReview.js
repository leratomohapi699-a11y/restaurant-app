import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { createReview, updateReview, getReviewsByRestaurant } from '../services/api';

const AddReview = () => {
  const { restaurantId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const editReviewId = searchParams.get('edit');

  const [formData, setFormData] = useState({
    userName: '',
    rating: 5,
    comment: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (editReviewId) {
      fetchReviewData();
    }
  }, [editReviewId]);

  const fetchReviewData = async () => {
    try {
      const response = await getReviewsByRestaurant(restaurantId);
      const reviewToEdit = response.data.find(review => review.id === editReviewId);
      if (reviewToEdit) {
        setFormData({
          userName: reviewToEdit.userName,
          rating: reviewToEdit.rating,
          comment: reviewToEdit.comment
        });
        setIsEditing(true);
      } else {
        setError('Review not found');
      }
    } catch (err) {
      setError('Failed to fetch review data');
      console.error('Error fetching review:', err);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isEditing) {
        await updateReview(editReviewId, formData);
      } else {
        await createReview({
          ...formData,
          restaurantId
        });
      }
      navigate(`/restaurants/${restaurantId}`);
    } catch (err) {
      const errorMessage = err.response?.data?.error || err.message || `Failed to ${isEditing ? 'update' : 'create'} review`;
      setError(errorMessage);
      console.error('Submit error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card>
            <Card.Body>
              <Card.Title className="text-center h4 mb-4">
                {isEditing ? 'Edit Review' : 'Write a Review'}
              </Card.Title>
              
              {error && (
                <Alert variant="danger" dismissible onClose={() => setError('')}>
                  {error}
                </Alert>
              )}

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Your Name *</Form.Label>
                  <Form.Control
                    type="text"
                    name="userName"
                    value={formData.userName}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    disabled={loading}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Rating *</Form.Label>
                  <div>
                    {[1, 2, 3, 4, 5].map(star => (
                      <Form.Check
                        key={star}
                        inline
                        type="radio"
                        name="rating"
                        value={star}
                        checked={parseInt(formData.rating) === star}
                        onChange={handleChange}
                        label={`${star} ★`}
                        id={`rating-${star}`}
                        disabled={loading}
                      />
                    ))}
                  </div>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Review Comment *</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    name="comment"
                    value={formData.comment}
                    onChange={handleChange}
                    required
                    placeholder="Share your experience at this restaurant..."
                    disabled={loading}
                  />
                </Form.Group>

                <div className="d-grid gap-2">
                  <Button 
                    type="submit" 
                    variant="success" 
                    size="lg"
                    disabled={loading}
                  >
                    {loading ? (
                      isEditing ? 'Updating Review...' : 'Submitting Review...'
                    ) : (
                      isEditing ? 'Update Review' : 'Submit Review'
                    )}
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline-secondary"
                    onClick={() => navigate(`/restaurants/${restaurantId}`)}
                    disabled={loading}
                  >
                    Cancel
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AddReview;