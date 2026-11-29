import { useState } from 'react';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../api/axios';
import useAuthStore from '../store/authStore';
import { User, Shield } from 'lucide-react';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const { setAuth } = useAuthStore();

  const redirect = location.state?.from || '/';

  const fillCustomer = () => {
    setEmail('customer@solemate.com');
    setPassword('Customer123!');
  };

  const fillAdmin = () => {
    setEmail('admin@solemate.com');
    setPassword('Admin123!');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', { email, password });
      setAuth(data.token, data.user);
      toast.success(`Welcome back, ${data.user.name}!`);
      navigate(redirect);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="py-5" style={{ maxWidth: 460 }}>
      <Card className="border shadow-sm p-4 rounded-4">
        <Card.Body>
          <h3 className="fw-bold mb-1 text-center">Sign In</h3>
          <p className="text-muted small text-center mb-4">
            Enter your credentials to access your account
          </p>

          {/* Quick Demo Fill Buttons */}
          <Alert variant="light" className="border small mb-4">
            <div className="fw-semibold text-muted mb-2">⚡ Quick Demo Accounts:</div>
            <div className="d-flex gap-2">
              <Button
                variant="outline-primary"
                size="sm"
                className="flex-fill d-flex align-items-center justify-content-center gap-1"
                onClick={fillCustomer}
              >
                <User size={14} /> Customer
              </Button>
              <Button
                variant="outline-dark"
                size="sm"
                className="flex-fill d-flex align-items-center justify-content-center gap-1"
                onClick={fillAdmin}
              >
                <Shield size={14} /> Admin
              </Button>
            </div>
          </Alert>

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label className="small fw-semibold">Email Address</Form.Label>
              <Form.Control
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <div className="d-flex justify-content-between align-items-center mb-1">
                <Form.Label className="small fw-semibold mb-0">Password</Form.Label>
              </div>
              <Form.Control
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </Form.Group>

            <Button variant="dark" type="submit" className="w-100 fw-semibold py-2" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </Form>

          <div className="text-center mt-4 small text-muted">
            Don't have an account?{' '}
            <Link to="/signup" className="text-dark fw-bold text-decoration-none">
              Sign Up
            </Link>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default LoginPage;
