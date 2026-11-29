import { useEffect, useState } from 'react';
import { Card, Row, Col, Button, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import api from '../../api/axios';
import { toast } from 'react-toastify';

const WishlistPage = () => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchWishlist = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/auth/me');
      setWishlist(data.user.wishlist || []);
    } catch (err) {
      console.error('Failed to load wishlist', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const handleRemove = async (productId) => {
    try {
      await api.put(`/auth/wishlist/${productId}`);
      setWishlist((prev) => prev.filter((p) => p._id !== productId));
      toast.info('Item removed from wishlist');
    } catch (err) {
      toast.error('Failed to update wishlist');
    }
  };

  if (loading) {
    return (
      <Card className="border shadow-sm p-4 text-center">
        <Spinner animation="border" />
      </Card>
    );
  }

  return (
    <Card className="border shadow-sm p-4 rounded-3">
      <h5 className="fw-bold mb-4">My Wishlist</h5>

      {!wishlist.length ? (
        <p className="text-muted small">Your wishlist is currently empty.</p>
      ) : (
        <Row className="g-3">
          {wishlist.map((item) => (
            <Col xs={6} md={4} key={item._id}>
              <Card className="h-100 border rounded-3 overflow-hidden shadow-sm">
                <img
                  src={item.images?.[0] || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400'}
                  alt={item.name}
                  style={{ height: 160, objectFit: 'cover' }}
                />
                <Card.Body className="p-3">
                  <h6 className="fw-bold mb-1 text-truncate">{item.name}</h6>
                  <div className="fw-bold mb-2">${item.price?.toFixed(2)}</div>
                  <div className="d-flex gap-2">
                    <Button as={Link} to={`/products/${item.slug}`} variant="dark" size="sm" className="w-100">
                      View
                    </Button>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => handleRemove(item._id)}
                      aria-label="Remove item"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Card>
  );
};

export default WishlistPage;
