import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';

const categories = [
  {
    label: 'Men',
    slug: 'men',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
  },
  {
    label: 'Women',
    slug: 'women',
    image: 'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=600',
  },
  {
    label: 'Kids',
    slug: 'kids',
    image: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=600',
  },
  {
    label: 'Sale',
    slug: 'sale',
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600',
  },
];

const CategoryCards = () => {
  return (
    <section className="py-5">
      <Container>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold mb-0" style={{ fontSize: '1.75rem' }}>
            Shop by Category
          </h2>
          <Link to="/products" className="text-dark fw-semibold text-decoration-none small">
            View All →
          </Link>
        </div>

        <Row className="g-3">
          {categories.map((cat) => (
            <Col xs={6} lg={3} key={cat.slug}>
              <Link
                to={`/products?category=${cat.slug}`}
                className="text-decoration-none"
                aria-label={`Shop ${cat.label}`}
              >
                <div className="category-card">
                  <img src={cat.image} alt={cat.label} loading="lazy" />
                  <div className="category-label">
                    {cat.label}
                    <div className="small fw-normal mt-1" style={{ opacity: 0.8 }}>
                      Shop Now →
                    </div>
                  </div>
                </div>
              </Link>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default CategoryCards;
