import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Button, Badge, Spinner } from 'react-bootstrap';
import { ShoppingBag, Heart, ArrowLeft } from 'lucide-react';
import { toast } from 'react-toastify';
import api from '../api/axios';
import useCartStore from '../store/cartStore';
import ImageGallery from '../components/products/ImageGallery';
import SizeSelector from '../components/products/SizeSelector';
import ColorSelector from '../components/products/ColorSelector';
import ProductTabs from '../components/products/ProductTabs';
import StickyAddToCart from '../components/products/StickyAddToCart';
import YouMayAlsoLike from '../components/products/YouMayAlsoLike';

const ProductDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addItem, openCart } = useCartStore();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const { data } = await api.get(`/products/${slug}`);
      setProduct(data.product);
      if (data.product.sizes?.length) setSelectedSize(data.product.sizes[0]);
      if (data.product.colors?.length) setSelectedColor(data.product.colors[0]);
    } catch (err) {
      toast.error('Product not found');
      navigate('/products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
    window.scrollTo(0, 0);
  }, [slug]);

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" />
      </Container>
    );
  }

  if (!product) return null;

  const handleAddToCart = () => {
    addItem(product, selectedSize, selectedColor, quantity);
    toast.success(`${product.name} added to cart!`);
    openCart();
  };

  const handleBuyNow = () => {
    addItem(product, selectedSize, selectedColor, quantity);
    navigate('/checkout');
  };

  return (
    <Container className="py-4">
      <Button
        variant="link"
        className="text-muted p-0 mb-4 d-inline-flex align-items-center gap-1 text-decoration-none"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft size={16} /> Back
      </Button>

      <Row className="g-4">
        {/* Gallery */}
        <Col md={7}>
          <ImageGallery images={product.images} name={product.name} />
        </Col>

        {/* Product Details */}
        <Col md={5} className="ps-md-4">
          <Badge bg="secondary" className="mb-2 text-uppercase" style={{ letterSpacing: 1 }}>
            {product.brand}
          </Badge>
          <h1 className="fw-bold fs-3 mb-2">{product.name}</h1>

          {/* Pricing */}
          <div className="d-flex align-items-center gap-3 mb-3">
            <span className="fs-4 fw-bold">${product.price.toFixed(2)}</span>
            {product.comparePrice && (
              <span className="text-muted text-decoration-line-through">
                ${product.comparePrice.toFixed(2)}
              </span>
            )}
          </div>

          <p className="text-muted small mb-4" style={{ lineHeight: 1.6 }}>
            {product.description}
          </p>

          {/* Color Selector */}
          <ColorSelector
            colors={product.colors}
            selectedColor={selectedColor}
            onSelect={setSelectedColor}
          />

          {/* Size Selector */}
          <SizeSelector
            sizes={product.sizes}
            selectedSize={selectedSize}
            onSelect={setSelectedSize}
          />

          {/* Actions */}
          <div className="d-flex flex-column gap-2 mb-4">
            <Button
              variant="dark"
              size="lg"
              className="d-flex align-items-center justify-content-center gap-2 fw-semibold py-3"
              onClick={handleAddToCart}
            >
              <ShoppingBag size={20} /> Add to Cart
            </Button>
            <Button
              variant="outline-dark"
              size="lg"
              className="fw-semibold py-3"
              onClick={handleBuyNow}
            >
              Buy It Now
            </Button>
          </div>
        </Col>
      </Row>

      {/* Tabs */}
      <ProductTabs product={product} onReviewAdded={fetchProduct} />

      {/* Recommended */}
      <YouMayAlsoLike category={product.category} currentProductId={product._id} />

      {/* Mobile Sticky CTA */}
      <StickyAddToCart product={product} onAddToCart={handleAddToCart} price={product.price} />
    </Container>
  );
};

export default ProductDetailPage;
