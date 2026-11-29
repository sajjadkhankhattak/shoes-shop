import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Container, Row, Col, Dropdown, Button, Offcanvas, Breadcrumb } from 'react-bootstrap';
import { Filter } from 'lucide-react';
import api from '../api/axios';
import ProductGrid from '../components/products/ProductGrid';
import FilterSidebar from '../components/products/FilterSidebar';

const ProductListPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [showMobileFilter, setShowMobileFilter] = useState(false);

  // Extract query filters
  const category = searchParams.get('category') || '';
  const brand = searchParams.get('brand') || '';
  const size = searchParams.get('size') || '';
  const color = searchParams.get('color') || '';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const sort = searchParams.get('sort') || '';
  const keyword = searchParams.get('keyword') || '';

  const filters = { category, brand, size, color, minPrice, maxPrice, sort, keyword };

  const updateFilters = (newFilters) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(newFilters).forEach(([key, val]) => {
      if (val !== undefined && val !== null && val !== '') {
        next.set(key, val);
      } else {
        next.delete(key);
      }
    });
    setSearchParams(next);
  };

  const resetFilters = () => {
    if (category) {
      setSearchParams({ category });
    } else {
      setSearchParams({});
    }
  };

  useEffect(() => {
    const fetchFilteredProducts = async () => {
      try {
        setLoading(true);
        const query = searchParams.toString();
        const { data } = await api.get(`/products?${query}`);
        setProducts(data.products);
        setTotal(data.total);
      } catch (err) {
        console.error('Failed to load products:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFilteredProducts();
  }, [searchParams]);

  return (
    <Container className="py-4">
      {/* Breadcrumb */}
      <Breadcrumb className="small mb-3">
        <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>
          {category ? category.charAt(0).toUpperCase() + category.slice(1) : 'All Shoes'}
        </Breadcrumb.Item>
      </Breadcrumb>

      {/* Header bar */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">
            {category ? `${category.charAt(0).toUpperCase() + category.slice(1)}'s Shoes` : 'Explore Footwear'}
          </h2>
          <p className="text-muted small mb-0">{total} products available</p>
        </div>

        <div className="d-flex align-items-center gap-2">
          {/* Mobile Filter Trigger */}
          <Button
            variant="outline-dark"
            size="sm"
            className="d-lg-none d-flex align-items-center gap-1"
            onClick={() => setShowMobileFilter(true)}
          >
            <Filter size={16} /> Filters
          </Button>

          {/* Sort Dropdown */}
          <Dropdown align="end">
            <Dropdown.Toggle variant="outline-secondary" size="sm" id="sort-dropdown">
              Sort by
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item onClick={() => updateFilters({ sort: '' })}>Newest</Dropdown.Item>
              <Dropdown.Item onClick={() => updateFilters({ sort: 'price_asc' })}>Price: Low to High</Dropdown.Item>
              <Dropdown.Item onClick={() => updateFilters({ sort: 'price_desc' })}>Price: High to Low</Dropdown.Item>
              <Dropdown.Item onClick={() => updateFilters({ sort: 'rating' })}>Highest Rated</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </div>
      </div>

      <Row>
        {/* Desktop Sidebar */}
        <Col lg={3} className="d-none d-lg-block pe-lg-4 border-end">
          <FilterSidebar filters={filters} onChange={updateFilters} onReset={resetFilters} />
        </Col>

        {/* Product Grid */}
        <Col lg={9} className="ps-lg-4">
          <ProductGrid products={products} loading={loading} />
        </Col>
      </Row>

      {/* Mobile Filters Offcanvas */}
      <Offcanvas show={showMobileFilter} onHide={() => setShowMobileFilter(false)} placement="start">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title className="fw-bold">Filters</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <FilterSidebar
            filters={filters}
            onChange={(f) => {
              updateFilters(f);
            }}
            onReset={() => {
              resetFilters();
              setShowMobileFilter(false);
            }}
          />
          <Button variant="dark" className="w-100 mt-4" onClick={() => setShowMobileFilter(false)}>
            Apply & View Products
          </Button>
        </Offcanvas.Body>
      </Offcanvas>
    </Container>
  );
};

export default ProductListPage;
