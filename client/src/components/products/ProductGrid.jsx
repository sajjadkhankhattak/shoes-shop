import { Row, Col } from 'react-bootstrap';
import ProductCard from './ProductCard';
import LoadingSkeleton from '../ui/LoadingSkeleton';

const ProductGrid = ({ products, loading }) => {
  if (loading) {
    return (
      <Row className="g-3">
        {Array.from({ length: 8 }).map((_, i) => (
          <Col xs={6} md={4} lg={3} key={i}>
            <LoadingSkeleton />
          </Col>
        ))}
      </Row>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="text-center py-5">
        <div style={{ fontSize: '3rem' }}>👟</div>
        <h5 className="mt-3 fw-semibold">No products found</h5>
        <p className="text-muted">Try adjusting your filters or search term.</p>
      </div>
    );
  }

  return (
    <Row className="g-3">
      {products.map((product) => (
        <Col xs={6} md={4} lg={3} key={product._id}>
          <ProductCard product={product} />
        </Col>
      ))}
    </Row>
  );
};

export default ProductGrid;
