import { Offcanvas, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { X, ShoppingBag, Trash2, Plus, Minus } from 'lucide-react';
import useCartStore from '../../store/cartStore';
import PromoCode from './PromoCode';
import { useState } from 'react';

const CartDrawer = () => {
  const { items, isOpen, closeCart, removeItem, updateQuantity, clearCart } = useCartStore();
  const [discount, setDiscount] = useState(0);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 9.99;
  const discountAmount = (subtotal * discount) / 100;
  const total = subtotal - discountAmount + (subtotal > 0 ? shipping : 0);

  return (
    <Offcanvas show={isOpen} onHide={closeCart} placement="end" style={{ maxWidth: 420 }}>
      <Offcanvas.Header className="border-bottom px-4">
        <Offcanvas.Title className="fw-bold d-flex align-items-center gap-2">
          <ShoppingBag size={20} />
          Your Cart
          {items.length > 0 && (
            <Badge bg="dark" pill>{items.reduce((s, i) => s + i.quantity, 0)}</Badge>
          )}
        </Offcanvas.Title>
        <button
          className="btn btn-sm btn-light rounded-circle"
          onClick={closeCart}
          aria-label="Close cart"
        >
          <X size={16} />
        </button>
      </Offcanvas.Header>

      <Offcanvas.Body className="px-4 d-flex flex-column">
        {items.length === 0 ? (
          <div className="flex-grow-1 d-flex flex-column align-items-center justify-content-center text-center">
            <ShoppingBag size={56} className="text-muted mb-3" strokeWidth={1} />
            <h6 className="fw-semibold">Your cart is empty</h6>
            <p className="text-muted small">Add some shoes and they'll appear here.</p>
            <Button variant="dark" onClick={closeCart} as={Link} to="/products">
              Start Shopping
            </Button>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="flex-grow-1 overflow-auto">
              {items.map((item, idx) => (
                <div key={`${item._id}-${item.size}-${item.color}-${idx}`}
                  className="d-flex gap-3 py-3 border-bottom"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-img"
                  />
                  <div className="flex-grow-1 min-w-0">
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <p className="fw-semibold mb-0 small"
                          style={{ lineHeight: 1.3, fontSize: '0.9rem' }}>
                          {item.name}
                        </p>
                        <p className="text-muted mb-1" style={{ fontSize: '0.78rem' }}>
                          {item.size} · {item.color}
                        </p>
                      </div>
                      <button
                        className="btn btn-sm text-muted p-0"
                        onClick={() => removeItem(item._id, item.size, item.color)}
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>

                    <div className="d-flex justify-content-between align-items-center mt-1">
                      {/* Quantity */}
                      <div className="d-flex align-items-center gap-2">
                        <button
                          className="btn btn-sm btn-outline-secondary p-0"
                          style={{ width: 26, height: 26 }}
                          onClick={() => updateQuantity(item._id, item.size, item.color, item.quantity - 1)}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="fw-semibold" style={{ minWidth: 20, textAlign: 'center' }}>
                          {item.quantity}
                        </span>
                        <button
                          className="btn btn-sm btn-outline-secondary p-0"
                          style={{ width: 26, height: 26 }}
                          onClick={() => updateQuantity(item._id, item.size, item.color, item.quantity + 1)}
                          aria-label="Increase quantity"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <span className="fw-bold">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Promo Code */}
            <PromoCode onApply={setDiscount} />

            {/* Order Summary */}
            <div className="border-top pt-3 mt-2">
              <div className="d-flex justify-content-between small mb-1">
                <span className="text-muted">Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="d-flex justify-content-between small mb-1 text-success">
                  <span>Discount ({discount}%)</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="d-flex justify-content-between small mb-2">
                <span className="text-muted">Shipping</span>
                <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
              </div>
              {subtotal < 100 && subtotal > 0 && (
                <p className="text-muted" style={{ fontSize: '0.75rem' }}>
                  Add ${(100 - subtotal).toFixed(2)} more for free shipping!
                </p>
              )}
              <div className="d-flex justify-content-between fw-bold fs-6 border-top pt-2 mt-1">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <Button
                as={Link}
                to="/checkout"
                variant="dark"
                size="lg"
                className="w-100 mt-3 fw-bold"
                onClick={closeCart}
              >
                Checkout →
              </Button>
              <Button
                variant="link"
                className="w-100 text-muted mt-1 small"
                onClick={closeCart}
              >
                Continue Shopping
              </Button>
            </div>
          </>
        )}
      </Offcanvas.Body>
    </Offcanvas>
  );
};

export default CartDrawer;
