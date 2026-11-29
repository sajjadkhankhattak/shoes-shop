import { useEffect, useState } from 'react';
import { Card, Table, Badge, Spinner } from 'react-bootstrap';
import api from '../../api/axios';

const OrderHistoryPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await api.get('/orders/myorders');
        setOrders(data.orders);
      } catch (err) {
        console.error('Failed to load orders', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) {
    return (
      <Card className="border shadow-sm p-4 text-center">
        <Spinner animation="border" />
      </Card>
    );
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'paid':
        return <Badge bg="success">Paid</Badge>;
      case 'shipped':
        return <Badge bg="primary">Shipped</Badge>;
      case 'delivered':
        return <Badge bg="info">Delivered</Badge>;
      case 'cancelled':
        return <Badge bg="danger">Cancelled</Badge>;
      default:
        return <Badge bg="secondary">{status}</Badge>;
    }
  };

  return (
    <Card className="border shadow-sm p-4 rounded-3">
      <h5 className="fw-bold mb-4">My Orders</h5>

      {!orders.length ? (
        <p className="text-muted small">You haven't placed any orders yet.</p>
      ) : (
        <div className="table-responsive">
          <Table hover className="align-middle small">
            <thead>
              <tr className="text-muted">
                <th>Order ID</th>
                <th>Date</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td className="fw-bold">{order._id.substring(order._id.length - 8)}</td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td>
                    {order.items.map((i) => `${i.name} (x${i.quantity})`).join(', ')}
                  </td>
                  <td className="fw-bold">${order.totalPrice.toFixed(2)}</td>
                  <td>{getStatusBadge(order.status)}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}
    </Card>
  );
};

export default OrderHistoryPage;
