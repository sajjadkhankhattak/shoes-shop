import { useState } from 'react';
import { Container, Row, Col, Card, Alert, Button } from 'react-bootstrap';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import useCartStore from '../store/cartStore';
import useAuthStore from '../store/authStore';
import StepIndicator from '../components/checkout/StepIndicator';
import ShippingForm from '../components/checkout/ShippingForm';
import PaymentForm from '../components/checkout/PaymentForm';
import api from '../api/axios';
import { UserCheck } from 'lucide-react';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_placeholder');

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { items, clearCart } = useCartStore();
  const { isAuthenticated, setAuth } = useAuthStore();

  const [step, setStep] = useState(1);
  const [shippingAddress, setShippingAddress] = useState(null);
  const [loading, setLoading] = useState(false);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shippingPrice = subtotal > 100 ? 0 : 9.99;
  const totalPrice = subtotal + (subtotal > 0 ? shippingPrice : 0);

  const handleQuickDemoLogin = async () => {
    try {
      const { data } = await api.post('/auth/login', {
        email: 'customer@solemate.com',
        password: 'Customer123!',
      });
      setAuth(data.token, data.user);
      toast.success('Logged in as Demo Customer!');
    } catch (err) {
      toast.error('Demo login failed: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleShippingSubmit = (data) => {
    setShippingAddress(data);
    setStep(2);
  };

  const handleDemoPaymentComplete = async () => {
    if (!isAuthenticated) {
      toast.info('Signing you in as Demo Customer to complete the order...');
      await handleQuickDemoLogin();
    }

    setLoading(true);
    try {
      // 1. Create order on backend
      const orderPayload = {
        items: items.map((i) => ({
          product: i._id,
          name: i.name,
          image: i.image,
          price: i.price,
          size: i.size,
          color: i.color,
          quantity: i.quantity,
        })),
        shippingAddress: shippingAddress || {
          fullName: 'Demo Customer',
          address: '123 Sneaker Way',
          city: 'New York',
          postalCode: '10001',
          country: 'United States',
        },
        itemsPrice: subtotal,
        shippingPrice,
        totalPrice,
      };

      const { data: orderData } = await api.post('/orders', orderPayload);
      const createdOrder = orderData.order;

      // 2. Mark order paid
      await api.put(`/orders/${createdOrder._id}/pay`, {
        paymentIntentId: 'pi_test_' + Date.now(),
      });

      clearCart();
      toast.success('Order placed successfully!');
      navigate(`/checkout/success?orderId=${createdOrder._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Payment failed');
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentComplete = async (stripe, cardElement) => {
    if (!isAuthenticated) {
      toast.error('Please sign in or use Demo Login before completing payment.');
      return;
    }

    setLoading(true);
    try {
      // 1. Create order on backend
      const orderPayload = {
        items: items.map((i) => ({
          product: i._id,
          name: i.name,
          image: i.image,
          price: i.price,
          size: i.size,
          color: i.color,
          quantity: i.quantity,
        })),
        shippingAddress,
        itemsPrice: subtotal,
        shippingPrice,
        totalPrice,
      };

      const { data: orderData } = await api.post('/orders', orderPayload);
      const createdOrder = orderData.order;

      // 2. Create Stripe Payment Intent
      const { data: intentData } = await api.post('/payment/create-intent', {
        amount: Math.round(totalPrice * 100),
        orderId: createdOrder._id,
      });

      if (intentData.demoMode || !stripe) {
        await api.put(`/orders/${createdOrder._id}/pay`, {
          paymentIntentId: intentData.paymentIntentId || 'pi_test_' + Date.now(),
        });
        clearCart();
        navigate(`/checkout/success?orderId=${createdOrder._id}`);
        return;
      }

      // 3. Confirm card payment with Stripe
      const { error, paymentIntent } = await stripe.confirmCardPayment(intentData.clientSecret, {
        payment_method: {
          card: cardElement,
          billing_details: {
            name: shippingAddress.fullName,
          },
        },
      });

      if (error) {
        throw new Error(error.message);
      }

      if (paymentIntent.status === 'succeeded') {
        await api.put(`/orders/${createdOrder._id}/pay`, {
          paymentIntentId: paymentIntent.id,
        });

        clearCart();
        navigate(`/checkout/success?orderId=${createdOrder._id}`);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Payment failed');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  if (!items.length && step === 1) {
    return (
      <Container className="py-5 text-center">
        <h4>Your cart is empty</h4>
        <p className="text-muted">Add some sneakers to proceed with checkout.</p>
        <Link to="/products" className="btn btn-dark mt-2">
          Browse Shoes
        </Link>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <StepIndicator currentStep={step} />

      {!isAuthenticated && (
        <Alert variant="warning" className="d-flex justify-content-between align-items-center mb-4">
          <div className="d-flex align-items-center gap-2 small">
            <UserCheck size={18} />
            <span>You are checking out as a guest. Sign in or use a demo account for tracking order history.</span>
          </div>
          <Button variant="outline-dark" size="sm" onClick={handleQuickDemoLogin}>
            Use Demo Customer Account
          </Button>
        </Alert>
      )}

      <Row className="g-4">
        {/* Checkout Forms */}
        <Col md={7}>
          {step === 1 && (
            <ShippingForm defaultValues={shippingAddress} onSubmit={handleShippingSubmit} />
          )}

          {step === 2 && (
            <Elements stripe={stripePromise}>
              <PaymentForm
                onBack={() => setStep(1)}
                onComplete={handlePaymentComplete}
                onDemoComplete={handleDemoPaymentComplete}
                amount={totalPrice}
                loading={loading}
              />
            </Elements>
          )}
        </Col>

        {/* Order Summary Sidebar */}
        <Col md={5}>
          <Card className="border shadow-sm p-3">
            <Card.Body>
              <h5 className="fw-bold mb-3">Order Summary</h5>
              <div className="d-flex flex-column gap-3 mb-3" style={{ maxHeight: 260, overflowY: 'auto' }}>
                {items.map((item, idx) => (
                  <div key={idx} className="d-flex gap-3 align-items-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 6 }}
                    />
                    <div className="flex-grow-1 min-w-0">
                      <div className="small fw-semibold text-truncate">{item.name}</div>
                      <div className="small text-muted">
                        Size: {item.size} · Qty: {item.quantity}
                      </div>
                    </div>
                    <div className="small fw-bold">${(item.price * item.quantity).toFixed(2)}</div>
                  </div>
                ))}
              </div>

              <hr />

              <div className="d-flex justify-content-between small mb-2">
                <span className="text-muted">Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between small mb-2">
                <span className="text-muted">Shipping</span>
                <span>{shippingPrice === 0 ? 'FREE' : `$${shippingPrice.toFixed(2)}`}</span>
              </div>
              <div className="d-flex justify-content-between fw-bold fs-6 mt-3 pt-2 border-top">
                <span>Total</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default CheckoutPage;
