import { Container, Row, Col, Card, ListGroup } from 'react-bootstrap';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Package, User, Heart } from 'lucide-react';
import useAuthStore from '../../store/authStore';

const AccountPage = () => {
  const { user } = useAuthStore();
  const location = useLocation();

  const links = [
    { label: 'Order History', path: '/account/orders', icon: Package },
    { label: 'Wishlist', path: '/account/wishlist', icon: Heart },
  ];

  return (
    <Container className="py-4">
      <Row className="g-4">
        {/* Account Sidebar */}
        <Col md={3}>
          <Card className="border shadow-sm p-3 rounded-3 mb-3">
            <div className="d-flex align-items-center gap-3 mb-3 pb-3 border-bottom">
              <div
                className="bg-dark text-white rounded-circle d-flex align-items-center justify-content-center fw-bold"
                style={{ width: 44, height: 44 }}
              >
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div>
                <h6 className="fw-bold mb-0">{user?.name}</h6>
                <span className="text-muted small">{user?.email}</span>
              </div>
            </div>

            <ListGroup variant="flush">
              {links.map((link) => {
                const Icon = link.icon;
                const isActive = location.pathname === link.path;
                return (
                  <ListGroup.Item
                    key={link.path}
                    as={Link}
                    to={link.path}
                    action
                    className={`d-flex align-items-center gap-2 border-0 px-2 py-2 rounded ${
                      isActive ? 'bg-light fw-bold text-dark' : 'text-secondary'
                    }`}
                  >
                    <Icon size={18} />
                    <span>{link.label}</span>
                  </ListGroup.Item>
                );
              })}
            </ListGroup>
          </Card>
        </Col>

        {/* Content Area */}
        <Col md={9}>
          <Outlet />
        </Col>
      </Row>
    </Container>
  );
};

export default AccountPage;
