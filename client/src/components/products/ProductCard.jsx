import { Link } from 'react-router-dom';
import { Card, Badge } from 'react-bootstrap';
import { Heart } from 'lucide-react';
import { toast } from 'react-toastify';
import useCartStore from '../../store/cartStore';

const ProductCard = ({ product }) => {
  const { addItem, openCart } = useCartStore();
  const isOnSale = product.comparePrice && product.comparePrice > product.price;
  const discount = isOnSale
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : null;

  const handleQuickAdd = (e) => {
    e.preventDefault(); // Don't navigate
    const defaultSize = product.sizes[0];
    const defaultColor = product.colors[0];
    addItem(product, defaultSize, defaultColor);
    toast.success(`${product.name} added to cart!`, {
      position: 'top-right',
      autoClose: 2500,
    });
    openCart();
  };

  const fallbackImage = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600';

  return (
    <Card className="product-card h-100 border-0 shadow-sm">
      <Link to={`/products/${product.slug}`} className="text-decoration-none text-dark">
        {/* Image */}
        <div className="product-card-img-wrapper position-relative">
          <img
            src={product.images && product.images[0] ? product.images[0] : fallbackImage}
            alt={product.name}
            className="product-card-img"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = fallbackImage;
            }}
          />
          {isOnSale && <span className="sale-badge">-{discount}%</span>}
          {product.featured && !isOnSale && (
            <span
              className="sale-badge"
              style={{ background: '#111' }}
            >
              New
            </span>
          )}
          {/* Quick add overlay */}
          <div
            className="position-absolute bottom-0 start-0 end-0 p-2 d-none d-md-block"
            style={{
              background: 'linear-gradient(transparent, rgba(0,0,0,0.6))',
              opacity: 0,
              transition: 'opacity 0.2s',
            }}
          >
            <button
              onClick={handleQuickAdd}
              className="btn btn-sm btn-light w-100 fw-semibold"
            >
              Quick Add
            </button>
          </div>
        </div>

        {/* Body */}
        <Card.Body className="px-3 py-3">
          <div className="d-flex justify-content-between align-items-start mb-1">
            <div>
              <p className="text-muted small mb-0 text-uppercase" style={{ fontSize: '0.7rem', letterSpacing: '0.5px' }}>
                {product.brand}
              </p>
              <h6 className="fw-semibold mb-0 mt-1" style={{ fontSize: '0.95rem', lineHeight: 1.3 }}>
                {product.name}
              </h6>
            </div>
            <Heart size={16} className="text-muted mt-1 flex-shrink-0" />
          </div>

          {/* Rating */}
          {product.numReviews > 0 && (
            <div className="d-flex align-items-center gap-1 mt-2 mb-2">
              <span className="text-warning" style={{ fontSize: '0.75rem' }}>
                {'★'.repeat(Math.round(product.rating))}
                {'☆'.repeat(5 - Math.round(product.rating))}
              </span>
              <span className="text-muted" style={{ fontSize: '0.72rem' }}>
                ({product.numReviews})
              </span>
            </div>
          )}

          {/* Price */}
          <div className="d-flex align-items-center gap-2 mt-1">
            <span className="fw-bold">${product.price.toFixed(2)}</span>
            {isOnSale && (
              <span className="text-muted text-decoration-line-through small">
                ${product.comparePrice.toFixed(2)}
              </span>
            )}
          </div>

          {/* Colors preview */}
          <div className="d-flex gap-1 mt-2">
            {product.colors.slice(0, 4).map((color) => (
              <span
                key={color}
                className="border rounded-circle"
                title={color}
                style={{
                  width: 14,
                  height: 14,
                  background: color.toLowerCase(),
                  display: 'inline-block',
                }}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-muted" style={{ fontSize: '0.7rem' }}>
                +{product.colors.length - 4}
              </span>
            )}
          </div>
        </Card.Body>
      </Link>

      {/* Mobile quick add */}
      <div className="px-3 pb-3 d-md-none">
        <button
          onClick={handleQuickAdd}
          className="btn btn-dark btn-sm w-100 fw-semibold"
        >
          Add to Cart
        </button>
      </div>
    </Card>
  );
};

export default ProductCard;
