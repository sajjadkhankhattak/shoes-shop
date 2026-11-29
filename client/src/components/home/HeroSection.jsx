import { Link } from 'react-router-dom';
import { Container, Button } from 'react-bootstrap';
import { ArrowRight } from 'lucide-react';

const HeroSection = () => {
  return (
    <section
      className="hero-section"
      style={{
        backgroundImage:
          'url(https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1600&auto=format&fit=crop)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
      aria-label="Hero — Step Into Greatness"
    >
      <Container className="hero-content text-center text-md-start py-5">
        <div style={{ maxWidth: 600 }}>
          <p
            className="text-uppercase fw-semibold mb-3"
            style={{ color: '#E63946', letterSpacing: '3px', fontSize: '0.85rem' }}
          >
            New Season Arrivals
          </p>

          <h1 className="hero-title mb-4">
            Step Into<br />
            <span style={{ color: '#E63946' }}>Greatness.</span>
          </h1>

          <p className="hero-subtitle mb-5">
            Premium footwear from the world's most iconic brands.
            <br />
            Find your perfect fit.
          </p>

          <div className="d-flex flex-column flex-sm-row gap-3">
            <Button
              as={Link}
              to="/products"
              size="lg"
              style={{ background: '#E63946', borderColor: '#E63946', fontWeight: 700 }}
            >
              Shop Now <ArrowRight size={18} className="ms-1" />
            </Button>
            <Button
              as={Link}
              to="/products?category=sale"
              size="lg"
              variant="outline-light"
              className="fw-semibold"
            >
              View Sale
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default HeroSection;
