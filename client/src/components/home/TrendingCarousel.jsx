import { Carousel, Container, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../../api/axios';

const TrendingCarousel = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await api.get('/products?featured=true&limit=5');
        setFeatured(data.products);
      } catch (err) {
        console.error('Failed to load featured products:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  if (loading) {
    return (
      <section className="py-5 bg-light">
        <Container>
          <h2 className="fw-bold mb-4">Trending Now</h2>
          <div
            className="rounded-4 placeholder-glow"
            style={{ height: 400, background: '#e9ecef' }}
          />
        </Container>
      </section>
    );
  }

  if (!featured.length) return null;

  return (
    <section className="py-5 bg-light">
      <Container>
        <h2 className="fw-bold mb-4" style={{ fontSize: '1.75rem' }}>
          Trending Now 🔥
        </h2>

        <Carousel
          interval={4000}
          indicators={true}
          controls={featured.length > 1}
          className="rounded-4 overflow-hidden shadow-sm"
        >
          {featured.map((product) => (
            <Carousel.Item key={product._id}>
              <div
                className="d-flex flex-column flex-md-row align-items-center"
                style={{ minHeight: 380, background: '#111' }}
              >
                {/* Text Side */}
                <div className="p-5 text-white order-2 order-md-1" style={{ flex: 1 }}>
                  <Badge bg="danger" className="mb-3 text-uppercase" style={{ letterSpacing: 1 }}>
                    {product.brand}
                  </Badge>
                  <h3 className="fw-bold mb-3" style={{ fontSize: 'clamp(1.3rem, 3vw, 2rem)' }}>
                    {product.name}
                  </h3>
                  <p className="mb-4" style={{ color: 'rgba(255,255,255,0.7)', maxWidth: 320 }}>
                    {product.description.substring(0, 100)}...
                  </p>
                  <div className="d-flex align-items-center gap-3">
                    <span className="fw-bold fs-4">${product.price}</span>
                    <Link
                      to={`/products/${product.slug}`}
                      className="btn btn-sm fw-semibold px-4"
                      style={{ background: '#E63946', color: 'white', border: 'none' }}
                    >
                      Shop Now
                    </Link>
                  </div>
                </div>

                {/* Image Side */}
                <div
                  className="order-1 order-md-2 w-100"
                  style={{ flex: 1, maxHeight: 380, overflow: 'hidden' }}
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-100 h-100"
                    style={{ objectFit: 'cover' }}
                  />
                </div>
              </div>
            </Carousel.Item>
          ))}
        </Carousel>
      </Container>
    </section>
  );
};

export default TrendingCarousel;
