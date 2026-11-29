import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { Button, Alert } from 'react-bootstrap';
import { useState } from 'react';
import { Lock, Zap } from 'lucide-react';

const PaymentForm = ({ onBack, onComplete, onDemoComplete, amount, loading }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [errorMsg, setErrorMsg] = useState('');
  const [processing, setProcessing] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setProcessing(true);
    setErrorMsg('');

    const cardElement = elements.getElement(CardElement);
    if (!cardElement) {
      setProcessing(false);
      return;
    }

    try {
      await onComplete(stripe, cardElement);
    } catch (err) {
      setErrorMsg(err.message || 'Payment processing failed');
    } finally {
      setProcessing(false);
    }
  };

  const handleDemoSubmit = async () => {
    setProcessing(true);
    setErrorMsg('');
    try {
      if (onDemoComplete) {
        await onDemoComplete();
      }
    } catch (err) {
      setErrorMsg(err.message || 'Demo payment failed');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="bg-white p-4 rounded-3 border">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="fw-bold mb-0">Payment Method</h5>
        <div className="d-flex align-items-center gap-1 text-muted small">
          <Lock size={14} />
          <span>Encrypted & Secure</span>
        </div>
      </div>

      {/* Instant Demo Payment Banner */}
      <div className="p-3 mb-4 rounded-3 border border-success-subtle bg-success-subtle d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2">
        <div>
          <div className="fw-bold text-success-emphasis small d-flex align-items-center gap-1">
            <Zap size={15} /> Instant Demo / Test Checkout
          </div>
          <div className="text-muted small">
            Place order immediately without requiring live Stripe keys.
          </div>
        </div>
        <Button
          variant="success"
          size="sm"
          className="fw-semibold text-nowrap px-3"
          disabled={processing || loading}
          onClick={handleDemoSubmit}
        >
          {processing || loading ? 'Placing Order...' : `Place Test Order ($${amount.toFixed(2)})`}
        </Button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="small fw-semibold text-muted mb-2">Or Pay with Card (Stripe Test)</div>
        <div className="p-3 border rounded bg-light mb-4">
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: '16px',
                  color: '#32325d',
                  '::placeholder': {
                    color: '#aab7c4',
                  },
                },
                invalid: {
                  color: '#fa755a',
                  iconColor: '#fa755a',
                },
              },
            }}
          />
        </div>

        {errorMsg && <Alert variant="danger" className="py-2 small">{errorMsg}</Alert>}

        <div className="d-flex justify-content-between align-items-center mt-4">
          <Button variant="outline-secondary" type="button" onClick={onBack} disabled={processing || loading}>
            ← Back to Shipping
          </Button>
          <Button variant="dark" type="submit" disabled={!stripe || processing || loading} className="fw-semibold px-4">
            {processing || loading ? 'Processing...' : `Pay $${amount.toFixed(2)} with Stripe`}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default PaymentForm;
