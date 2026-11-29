import { Button } from 'react-bootstrap';
import { ShoppingBag } from 'lucide-react';

const StickyAddToCart = ({ product, onAddToCart, price }) => {
  return (
    <div className="sticky-atc">
      <div className="d-flex justify-content-between align-items-center gap-3">
        <div>
          <div className="small text-muted text-truncate" style={{ maxWidth: 160 }}>
            {product.name}
          </div>
          <div className="fw-bold">${price.toFixed(2)}</div>
        </div>
        <Button
          variant="dark"
          size="sm"
          className="flex-grow-1 d-flex align-items-center justify-content-center gap-2 py-2 fw-semibold"
          onClick={onAddToCart}
        >
          <ShoppingBag size={16} />
          Add to Cart
        </Button>
      </div>
    </div>
  );
};

export default StickyAddToCart;
