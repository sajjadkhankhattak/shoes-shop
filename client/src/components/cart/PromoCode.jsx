import { useState } from 'react';
import { Form, Button, InputGroup } from 'react-bootstrap';
import { Tag } from 'lucide-react';

const PromoCode = ({ onApply }) => {
  const [code, setCode] = useState('');
  const [applied, setApplied] = useState(false);
  const [error, setError] = useState('');

  const validCode = import.meta.env.VITE_PROMO_CODE || 'SOLEMATE10';
  const discountRate = Number(import.meta.env.VITE_PROMO_DISCOUNT || 10);

  const handleApply = (e) => {
    e.preventDefault();
    setError('');

    if (code.trim().toUpperCase() === validCode.toUpperCase()) {
      setApplied(true);
      onApply(discountRate);
    } else {
      setError('Invalid coupon code');
    }
  };

  const handleRemove = () => {
    setApplied(false);
    setCode('');
    setError('');
    onApply(0);
  };

  return (
    <div className="py-2 border-top">
      {applied ? (
        <div className="d-flex justify-content-between align-items-center bg-light p-2 rounded">
          <div className="d-flex align-items-center gap-2 text-success small fw-semibold">
            <Tag size={16} />
            <span>{validCode} ({discountRate}% OFF applied)</span>
          </div>
          <Button variant="link" size="sm" className="text-danger p-0 text-decoration-none" onClick={handleRemove}>
            Remove
          </Button>
        </div>
      ) : (
        <Form onSubmit={handleApply}>
          <InputGroup size="sm">
            <Form.Control
              placeholder="Promo code (e.g. SOLEMATE10)"
              value={code}
              onChange={(e) => {
                setCode(e.target.value);
                setError('');
              }}
            />
            <Button variant="outline-dark" type="submit" disabled={!code.trim()}>
              Apply
            </Button>
          </InputGroup>
          {error && <div className="text-danger small mt-1">{error}</div>}
        </Form>
      )}
    </div>
  );
};

export default PromoCode;
