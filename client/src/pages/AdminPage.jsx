import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Modal, Form, Badge, Spinner } from 'react-bootstrap';
import { Plus, Trash2, Edit, Package, DollarSign, Users, ShoppingCart } from 'lucide-react';
import { toast } from 'react-toastify';
import api from '../api/axios';
import useAuthStore from '../store/authStore';

const AdminPage = () => {
  const { user } = useAuthStore();
  const [products, setProducts] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const initialForm = {
    name: '',
    slug: '',
    brand: 'Nike',
    category: 'men',
    price: '',
    comparePrice: '',
    stock: 50,
    featured: false,
    description: '',
    images: '',
    sizes: '7, 8, 9, 10, 11',
    colors: 'Black, White',
  };
  const [formData, setFormData] = useState(initialForm);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [prodRes, statsRes] = await Promise.all([
        api.get('/admin/products'),
        api.get('/admin/stats').catch(() => ({ data: { stats: null } })),
      ]);
      setProducts(prodRes.data.products || []);
      setStats(statsRes.data.stats || null);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to fetch admin data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenCreate = () => {
    setEditingProduct(null);
    setFormData(initialForm);
    setShowModal(true);
  };

  const handleOpenEdit = (prod) => {
    setEditingProduct(prod);
    setFormData({
      name: prod.name,
      slug: prod.slug,
      brand: prod.brand,
      category: prod.category,
      price: prod.price,
      comparePrice: prod.comparePrice || '',
      stock: prod.stock,
      featured: !!prod.featured,
      description: prod.description || '',
      images: prod.images ? prod.images.join('\n') : '',
      sizes: prod.sizes ? prod.sizes.join(', ') : '',
      colors: prod.colors ? prod.colors.join(', ') : '',
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await api.delete(`/products/${id}`);
      toast.success('Product deleted successfully');
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete product');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const payload = {
        name: formData.name.trim(),
        slug:
          formData.slug.trim() ||
          formData.name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)+/g, ''),
        brand: formData.brand,
        category: formData.category,
        price: Number(formData.price),
        comparePrice: formData.comparePrice ? Number(formData.comparePrice) : null,
        stock: Number(formData.stock),
        featured: Boolean(formData.featured),
        description: formData.description.trim(),
        images: formData.images
          .split('\n')
          .map((url) => url.trim())
          .filter(Boolean),
        sizes: formData.sizes
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        colors: formData.colors
          .split(',')
          .map((c) => c.trim())
          .filter(Boolean),
      };

      if (!payload.images.length) {
        payload.images = ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800'];
      }

      if (editingProduct) {
        const { data } = await api.put(`/products/${editingProduct._id}`, payload);
        toast.success('Product updated!');
        setProducts((prev) =>
          prev.map((p) => (p._id === editingProduct._id ? data.product : p))
        );
      } else {
        const { data } = await api.post('/products', payload);
        toast.success('Product added successfully!');
        setProducts((prev) => [data.product, ...prev]);
      }

      setShowModal(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save product');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Container className="py-4">
      {/* Header */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <div>
          <h2 className="fw-bold mb-1">Admin Dashboard</h2>
          <p className="text-muted small mb-0">Manage catalog, view inventory, and create products</p>
        </div>
        <Button variant="dark" className="d-flex align-items-center gap-2 fw-semibold" onClick={handleOpenCreate}>
          <Plus size={18} /> Add New Product
        </Button>
      </div>

      {/* Stats Cards */}
      {stats && (
        <Row className="g-3 mb-4">
          <Col xs={6} md={3}>
            <Card className="border-0 shadow-sm p-3">
              <div className="d-flex align-items-center gap-3">
                <div className="bg-light p-2 rounded-3 text-dark">
                  <Package size={24} />
                </div>
                <div>
                  <div className="small text-muted">Total Products</div>
                  <h4 className="fw-bold mb-0">{stats.totalProducts}</h4>
                </div>
              </div>
            </Card>
          </Col>
          <Col xs={6} md={3}>
            <Card className="border-0 shadow-sm p-3">
              <div className="d-flex align-items-center gap-3">
                <div className="bg-light p-2 rounded-3 text-success">
                  <DollarSign size={24} />
                </div>
                <div>
                  <div className="small text-muted">Revenue</div>
                  <h4 className="fw-bold mb-0">${stats.totalRevenue?.toFixed(2) || '0.00'}</h4>
                </div>
              </div>
            </Card>
          </Col>
          <Col xs={6} md={3}>
            <Card className="border-0 shadow-sm p-3">
              <div className="d-flex align-items-center gap-3">
                <div className="bg-light p-2 rounded-3 text-primary">
                  <ShoppingCart size={24} />
                </div>
                <div>
                  <div className="small text-muted">Total Orders</div>
                  <h4 className="fw-bold mb-0">{stats.totalOrders}</h4>
                </div>
              </div>
            </Card>
          </Col>
          <Col xs={6} md={3}>
            <Card className="border-0 shadow-sm p-3">
              <div className="d-flex align-items-center gap-3">
                <div className="bg-light p-2 rounded-3 text-warning">
                  <Users size={24} />
                </div>
                <div>
                  <div className="small text-muted">Customers</div>
                  <h4 className="fw-bold mb-0">{stats.totalUsers}</h4>
                </div>
              </div>
            </Card>
          </Col>
        </Row>
      )}

      {/* Product Table */}
      <Card className="border shadow-sm p-3 rounded-3">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="fw-bold mb-0">Inventory ({products.length})</h5>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <Spinner animation="border" />
          </div>
        ) : products.length === 0 ? (
          <p className="text-muted text-center py-4 mb-0">No products found. Add your first shoe!</p>
        ) : (
          <div className="table-responsive">
            <Table hover className="align-middle small">
              <thead>
                <tr className="text-muted">
                  <th>Image</th>
                  <th>Name</th>
                  <th>Brand</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Featured</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p._id}>
                    <td>
                      <img
                        src={p.images?.[0] || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100'}
                        alt={p.name}
                        style={{ width: 44, height: 44, objectFit: 'cover', borderRadius: 6 }}
                      />
                    </td>
                    <td className="fw-semibold">{p.name}</td>
                    <td>{p.brand}</td>
                    <td>
                      <Badge bg="secondary" className="text-uppercase">
                        {p.category}
                      </Badge>
                    </td>
                    <td className="fw-bold">${p.price?.toFixed(2)}</td>
                    <td>
                      <span className={p.stock < 15 ? 'text-danger fw-bold' : 'text-success'}>
                        {p.stock}
                      </span>
                    </td>
                    <td>{p.featured ? <Badge bg="dark">Yes</Badge> : <span className="text-muted">No</span>}</td>
                    <td className="text-end">
                      <Button
                        variant="outline-secondary"
                        size="sm"
                        className="me-2"
                        onClick={() => handleOpenEdit(p)}
                        aria-label="Edit product"
                      >
                        <Edit size={14} />
                      </Button>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => handleDelete(p._id)}
                        aria-label="Delete product"
                      >
                        <Trash2 size={14} />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        )}
      </Card>

      {/* Add / Edit Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title className="fw-bold fs-5">
            {editingProduct ? 'Edit Product' : 'Add New Product'}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body className="p-4">
            <Row className="g-3">
              <Col md={8}>
                <Form.Group>
                  <Form.Label className="small fw-semibold">Product Name</Form.Label>
                  <Form.Control
                    type="text"
                    required
                    placeholder="e.g. Nike Air Max Pulse"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group>
                  <Form.Label className="small fw-semibold">Slug (auto if empty)</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="nike-air-max-pulse"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label className="small fw-semibold">Brand</Form.Label>
                  <Form.Select
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                  >
                    <option value="Nike">Nike</option>
                    <option value="Adidas">Adidas</option>
                    <option value="New Balance">New Balance</option>
                    <option value="Puma">Puma</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label className="small fw-semibold">Category</Form.Label>
                  <Form.Select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    <option value="men">Men</option>
                    <option value="women">Women</option>
                    <option value="kids">Kids</option>
                    <option value="sale">Sale</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={4}>
                <Form.Group>
                  <Form.Label className="small fw-semibold">Price ($)</Form.Label>
                  <Form.Control
                    type="number"
                    step="0.01"
                    required
                    placeholder="129.99"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  />
                </Form.Group>
              </Col>

              <Col md={4}>
                <Form.Group>
                  <Form.Label className="small fw-semibold">Compare Price ($)</Form.Label>
                  <Form.Control
                    type="number"
                    step="0.01"
                    placeholder="159.99 (Optional)"
                    value={formData.comparePrice}
                    onChange={(e) => setFormData({ ...formData, comparePrice: e.target.value })}
                  />
                </Form.Group>
              </Col>

              <Col md={4}>
                <Form.Group>
                  <Form.Label className="small fw-semibold">Stock Quantity</Form.Label>
                  <Form.Control
                    type="number"
                    required
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                  />
                </Form.Group>
              </Col>

              <Col xs={12}>
                <Form.Group>
                  <Form.Label className="small fw-semibold">Image URLs (one per line)</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={2}
                    placeholder="https://images.unsplash.com/..."
                    value={formData.images}
                    onChange={(e) => setFormData({ ...formData, images: e.target.value })}
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label className="small fw-semibold">Available Sizes (comma separated)</Form.Label>
                  <Form.Control
                    type="text"
                    value={formData.sizes}
                    onChange={(e) => setFormData({ ...formData, sizes: e.target.value })}
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label className="small fw-semibold">Available Colors (comma separated)</Form.Label>
                  <Form.Control
                    type="text"
                    value={formData.colors}
                    onChange={(e) => setFormData({ ...formData, colors: e.target.value })}
                  />
                </Form.Group>
              </Col>

              <Col xs={12}>
                <Form.Group>
                  <Form.Label className="small fw-semibold">Description</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    required
                    placeholder="High-performance sneakers with responsive cushioning..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </Form.Group>
              </Col>

              <Col xs={12}>
                <Form.Check
                  type="checkbox"
                  id="featured-checkbox"
                  label="Feature this product on homepage carousel"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                />
              </Col>
            </Row>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="outline-secondary" onClick={() => setShowModal(false)}>
              Cancel
            </Button>
            <Button variant="dark" type="submit" disabled={submitting}>
              {submitting ? 'Saving...' : editingProduct ? 'Save Changes' : 'Create Product'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
};

export default AdminPage;
