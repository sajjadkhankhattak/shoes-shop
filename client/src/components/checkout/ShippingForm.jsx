import { Form, Button, Row, Col } from 'react-bootstrap';
import { useForm } from 'react-hook-form';

const ShippingForm = ({ defaultValues, onSubmit }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: defaultValues || {
      fullName: '',
      address: '',
      city: '',
      postalCode: '',
      country: 'United States',
      phone: '',
    },
  });

  return (
    <Form onSubmit={handleSubmit(onSubmit)} className="bg-white p-4 rounded-3 border">
      <h5 className="fw-bold mb-3">Shipping Address</h5>
      <Row className="g-3">
        <Col xs={12}>
          <Form.Group>
            <Form.Label className="small fw-semibold">Full Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="e.g. John Doe"
              {...register('fullName', { required: 'Full name is required' })}
              isInvalid={!!errors.fullName}
            />
            <Form.Control.Feedback type="invalid">
              {errors.fullName?.message}
            </Form.Control.Feedback>
          </Form.Group>
        </Col>

        <Col xs={12}>
          <Form.Group>
            <Form.Label className="small fw-semibold">Street Address</Form.Label>
            <Form.Control
              type="text"
              placeholder="123 Main Street, Apt 4B"
              {...register('address', { required: 'Street address is required' })}
              isInvalid={!!errors.address}
            />
            <Form.Control.Feedback type="invalid">
              {errors.address?.message}
            </Form.Control.Feedback>
          </Form.Group>
        </Col>

        <Col xs={12} sm={6}>
          <Form.Group>
            <Form.Label className="small fw-semibold">City</Form.Label>
            <Form.Control
              type="text"
              placeholder="New York"
              {...register('city', { required: 'City is required' })}
              isInvalid={!!errors.city}
            />
            <Form.Control.Feedback type="invalid">
              {errors.city?.message}
            </Form.Control.Feedback>
          </Form.Group>
        </Col>

        <Col xs={12} sm={6}>
          <Form.Group>
            <Form.Label className="small fw-semibold">Postal / Zip Code</Form.Label>
            <Form.Control
              type="text"
              placeholder="10001"
              {...register('postalCode', { required: 'Postal code is required' })}
              isInvalid={!!errors.postalCode}
            />
            <Form.Control.Feedback type="invalid">
              {errors.postalCode?.message}
            </Form.Control.Feedback>
          </Form.Group>
        </Col>

        <Col xs={12} sm={6}>
          <Form.Group>
            <Form.Label className="small fw-semibold">Country</Form.Label>
            <Form.Select {...register('country')}>
              <option value="United States">United States</option>
              <option value="Canada">Canada</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="Germany">Germany</option>
            </Form.Select>
          </Form.Group>
        </Col>

        <Col xs={12} sm={6}>
          <Form.Group>
            <Form.Label className="small fw-semibold">Phone Number</Form.Label>
            <Form.Control
              type="tel"
              placeholder="+1 555-0199"
              {...register('phone')}
            />
          </Form.Group>
        </Col>
      </Row>

      <div className="d-flex justify-content-end mt-4">
        <Button variant="dark" type="submit" className="fw-semibold px-4">
          Continue to Payment →
        </Button>
      </div>
    </Form>
  );
};

export default ShippingForm;
