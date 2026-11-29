import { Link, useNavigate } from 'react-router-dom';
import { Navbar, Container, Nav, NavDropdown, Badge, Button } from 'react-bootstrap';
import { ShoppingBag, Search, User, LogOut, Package, Shield } from 'lucide-react';
import useCartStore from '../../store/cartStore';
import useAuthStore from '../../store/authStore';
import CartDrawer from '../cart/CartDrawer';
import { useState } from 'react';

const AppNavbar = () => {
  const { items, openCart } = useCartStore();
  const { user, isAuthenticated, logout } = useAuthStore();
  const navigate = useNavigate();
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?keyword=${encodeURIComponent(searchQuery.trim())}`);
      setShowSearch(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      <Navbar bg="dark" variant="dark" expand="md" sticky="top" className="py-3">
        <Container>
          {/* Logo */}
          <Navbar.Brand as={Link} to="/">
            Sole<span>Mate</span>
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="main-nav" />

          <Navbar.Collapse id="main-nav">
            {/* Category Links */}
            <Nav className="me-auto gap-1">
              <Nav.Link as={Link} to="/products?category=men">Men</Nav.Link>
              <Nav.Link as={Link} to="/products?category=women">Women</Nav.Link>
              <Nav.Link as={Link} to="/products?category=kids">Kids</Nav.Link>
              <Nav.Link as={Link} to="/products?category=sale" style={{ color: '#E63946' }}>
                Sale
              </Nav.Link>
            </Nav>

            {/* Right-side Actions */}
            <Nav className="align-items-center gap-2">
              {/* Search */}
              <Button
                variant="link"
                className="text-white p-1"
                onClick={() => setShowSearch(!showSearch)}
                aria-label="Search"
              >
                <Search size={20} />
              </Button>

              {/* Cart */}
              <Button
                variant="link"
                className="text-white p-1 position-relative"
                onClick={openCart}
                aria-label={`Cart — ${itemCount} items`}
              >
                <ShoppingBag size={20} />
                {itemCount > 0 && (
                  <Badge
                    bg="danger"
                    pill
                    className="position-absolute"
                    style={{ top: '-4px', right: '-4px', fontSize: '0.6rem', minWidth: '18px' }}
                  >
                    {itemCount}
                  </Badge>
                )}
              </Button>

              {/* Auth */}
              {isAuthenticated ? (
                <NavDropdown
                  title={<User size={20} />}
                  id="user-dropdown"
                  align="end"
                  menuVariant="dark"
                >
                  <NavDropdown.ItemText className="text-muted small px-3 py-1">
                    {user?.name}
                  </NavDropdown.ItemText>
                  <NavDropdown.Divider />
                  <NavDropdown.Item as={Link} to="/account">
                    <User size={14} className="me-2" />My Account
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/account/orders">
                    <Package size={14} className="me-2" />Orders
                  </NavDropdown.Item>
                  {user?.role === 'admin' && (
                    <NavDropdown.Item as={Link} to="/admin" className="text-warning">
                      <Shield size={14} className="me-2" />Admin Dashboard
                    </NavDropdown.Item>
                  )}
                  <NavDropdown.Divider />
                  <NavDropdown.Item onClick={handleLogout} className="text-danger">
                    <LogOut size={14} className="me-2" />Logout
                  </NavDropdown.Item>
                </NavDropdown>
              ) : (
                <Button
                  as={Link}
                  to="/login"
                  variant="outline-light"
                  size="sm"
                  className="fw-semibold"
                >
                  Sign In
                </Button>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>

        {/* Search Bar Dropdown */}
        {showSearch && (
          <div className="bg-dark border-top border-secondary py-2">
            <Container>
              <form onSubmit={handleSearch}>
                <div className="d-flex gap-2">
                  <input
                    autoFocus
                    type="text"
                    className="form-control"
                    placeholder="Search for shoes, brands..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    aria-label="Search products"
                  />
                  <Button type="submit" variant="primary">Search</Button>
                  <Button
                    type="button"
                    variant="outline-secondary"
                    onClick={() => setShowSearch(false)}
                  >
                    ✕
                  </Button>
                </div>
              </form>
            </Container>
          </div>
        )}
      </Navbar>

      {/* Cart Drawer */}
      <CartDrawer />
    </>
  );
};

export default AppNavbar;
