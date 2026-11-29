import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import { Instagram, Twitter, Facebook, Youtube } from 'lucide-react';
import { useState } from 'react';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert(`Thanks for subscribing with ${email}!`);
    setEmail('');
  };

  return (
    <footer className="site-footer py-5 mt-5">
      <Container>
        <Row className="mb-5 g-4">
          {/* Brand */}
          <Col xs={12} md={4}>
            <h4 className="text-white fw-black mb-3">
              Sole<span style={{ color: '#E63946' }}>Mate</span>
            </h4>
            <p className="mb-4" style={{ maxWidth: 300 }}>
              Premium footwear for every step. Discover the latest from Nike, Adidas, New Balance, and Puma.
            </p>
            <div className="d-flex gap-3">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" aria-label="Social media link">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </Col>

          {/* Links */}
          <Col xs={6} md={2}>
            <h6>Shop</h6>
            <ul className="list-unstyled mt-3 d-flex flex-column gap-2">
              {['Men', 'Women', 'Kids', 'Sale'].map((cat) => (
                <li key={cat}>
                  <Link to={`/products?category=${cat.toLowerCase()}`}>{cat}</Link>
                </li>
              ))}
            </ul>
          </Col>

          <Col xs={6} md={2}>
            <h6>Help</h6>
            <ul className="list-unstyled mt-3 d-flex flex-column gap-2">
              {['FAQ', 'Shipping', 'Returns', 'Size Guide', 'Contact'].map((item) => (
                <li key={item}>
                  <a href="#">{item}</a>
                </li>
              ))}
            </ul>
          </Col>

          {/* Newsletter */}
          <Col xs={12} md={4}>
            <h6>Stay in the loop</h6>
            <p className="mt-3 mb-3 small">
              Get early access to new drops, exclusive offers, and style inspiration.
            </p>
            <form onSubmit={handleSubscribe}>
              <div className="d-flex gap-2">
                <input
                  type="email"
                  className="form-control form-control-sm"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  aria-label="Email for newsletter"
                  style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: 'white' }}
                />
                <button
                  type="submit"
                  className="btn btn-sm fw-semibold"
                  style={{ background: '#E63946', color: 'white', whiteSpace: 'nowrap' }}
                >
                  Subscribe
                </button>
              </div>
            </form>
          </Col>
        </Row>

        <hr style={{ borderColor: 'rgba(255,255,255,0.1)' }} />

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
          <small>© 2024 SoleMate. All rights reserved.</small>
          <div className="d-flex gap-3">
            <a href="#" className="small">Privacy Policy</a>
            <a href="#" className="small">Terms of Service</a>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
