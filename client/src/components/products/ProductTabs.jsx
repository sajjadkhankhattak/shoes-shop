import { Tab, Tabs, Form, Button } from 'react-bootstrap';
import { useState } from 'react';
import useAuthStore from '../../store/authStore';
import api from '../../api/axios';
import { toast } from 'react-toastify';

const ProductTabs = ({ product, onReviewAdded }) => {
  const { isAuthenticated, user } = useAuthStore();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    try {
      setSubmitting(true);
      await api.post(`/products/${product._id}/reviews`, { rating, comment });
      toast.success('Review posted successfully!');
      setComment('');
      if (onReviewAdded) onReviewAdded();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mt-5 pt-3">
      <Tabs defaultActiveKey="description" id="product-detail-tabs" className="mb-4">
        {/* Description */}
        <Tab eventKey="description" title="Description">
          <div className="py-2 text-secondary" style={{ lineHeight: 1.8 }}>
            <p>{product.description}</p>
          </div>
        </Tab>

        {/* Specs */}
        <Tab eventKey="specs" title="Specifications">
          <div className="py-2">
            {product.specs ? (
              <pre
                className="bg-light p-3 rounded text-secondary"
                style={{ fontFamily: 'inherit', whiteSpace: 'pre-wrap', lineHeight: 1.8 }}
              >
                {product.specs}
              </pre>
            ) : (
              <ul className="text-secondary mb-0" style={{ lineHeight: 1.8 }}>
                <li>Brand: {product.brand}</li>
                <li>Category: {product.category.toUpperCase()}</li>
                <li>Stock: {product.stock > 0 ? `${product.stock} units available` : 'Out of stock'}</li>
              </ul>
            )}
          </div>
        </Tab>

        {/* Reviews */}
        <Tab eventKey="reviews" title={`Reviews (${product.reviews?.length || 0})`}>
          <div className="py-2">
            {/* Reviews List */}
            {product.reviews && product.reviews.length > 0 ? (
              <div className="d-flex flex-column gap-3 mb-4">
                {product.reviews.map((rev) => (
                  <div key={rev._id} className="border-bottom pb-3">
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <strong className="small">{rev.name}</strong>
                      <span className="text-warning small">
                        {'★'.repeat(rev.rating)}{'☆'.repeat(5 - rev.rating)}
                      </span>
                    </div>
                    <p className="small text-muted mb-0">{rev.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted small">No reviews yet. Be the first to review this shoe!</p>
            )}

            {/* Leave a Review */}
            <div className="bg-light p-4 rounded-3 mt-4">
              <h6 className="fw-bold mb-3">Leave a Review</h6>
              {isAuthenticated ? (
                <Form onSubmit={handleSubmitReview}>
                  <Form.Group className="mb-3">
                    <Form.Label className="small fw-semibold">Rating</Form.Label>
                    <Form.Select
                      size="sm"
                      value={rating}
                      onChange={(e) => setRating(Number(e.target.value))}
                    >
                      <option value="5">5 - Excellent ★★★★★</option>
                      <option value="4">4 - Good ★★★★☆</option>
                      <option value="3">3 - Average ★★★☆☆</option>
                      <option value="2">2 - Fair ★★☆☆☆</option>
                      <option value="1">1 - Poor ★☆☆☆☆</option>
                    </Form.Select>
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label className="small fw-semibold">Your Review</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Share your thoughts about comfort, fit, and style..."
                      required
                    />
                  </Form.Group>
                  <Button variant="dark" size="sm" type="submit" disabled={submitting}>
                    {submitting ? 'Submitting...' : 'Submit Review'}
                  </Button>
                </Form>
              ) : (
                <p className="small text-muted mb-0">
                  Please <a href="/login" className="text-dark fw-bold">Sign In</a> to write a review.
                </p>
              )}
            </div>
          </div>
        </Tab>
      </Tabs>
    </div>
  );
};

export default ProductTabs;
