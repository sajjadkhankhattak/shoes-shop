import { useSearchParams, Link } from 'react-router-dom';
import { Container, Button, Card } from 'react-bootstrap';
import { CheckCircle2 } from 'lucide-react';

const OrderSuccessPage = () => {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId');

  return (
    <Container className="py-5 text-center" style={{ maxWidth: 600 }}>
      <Card className="border-0 shadow-sm p-4 rounded-4">
        <Card.Body>
          <CheckCircle2 size={64} className="text-success mb-3" />
          <h2 className="fw-bold mb-2">Order Confirmed!</h2>
          <p className="text-muted mb-4">
            Thank you for your purchase. We have received your order and are getting it ready to be shipped.
          </p>

          {orderId && (
            <div className="bg-light p-3 rounded mb-4 text-center">
              <span className="text-muted small">Order ID: </span>
              <span className="fw-bold small">{orderId}</span>
            </div>
          )}

          <div className="d-flex justify-content-center gap-3">
            <Button as={Link} to="/account/orders" variant="outline-dark">
              View Order History
            </Button>
            <Button as={Link} to="/products" variant="dark">
              Continue Shopping
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default OrderSuccessPage;
