import { Card, Placeholder } from 'react-bootstrap';

const LoadingSkeleton = () => {
  return (
    <Card className="product-card skeleton-card h-100 border-0 shadow-sm">
      <div className="skeleton-img placeholder-glow">
        <Placeholder xs={12} className="w-100 h-100" />
      </div>
      <Card.Body className="px-3 py-3">
        <Placeholder as="p" animation="glow" className="mb-1">
          <Placeholder xs={4} size="xs" />
        </Placeholder>
        <Placeholder as="h6" animation="glow" className="mb-2">
          <Placeholder xs={8} />
        </Placeholder>
        <Placeholder as="div" animation="glow">
          <Placeholder xs={5} size="sm" />
        </Placeholder>
      </Card.Body>
    </Card>
  );
};

export default LoadingSkeleton;
