import { Accordion, Form, Button } from 'react-bootstrap';

const brands = ['Nike', 'Adidas', 'New Balance', 'Puma'];
const sizes = ['5', '6', '7', '8', '9', '10', '11', '12', '13'];
const colors = ['Black', 'White', 'Red', 'Blue', 'Pink', 'Green', 'Grey', 'Navy', 'Yellow'];

const FilterSidebar = ({ filters, onChange, onReset }) => {
  const handleBrand = (brand, checked) => {
    const current = filters.brand ? filters.brand.split(',') : [];
    const updated = checked ? [...current, brand] : current.filter((b) => b !== brand);
    onChange({ brand: updated.join(',') });
  };

  const handleSize = (size, checked) => {
    const current = filters.size ? filters.size.split(',') : [];
    const updated = checked ? [...current, size] : current.filter((s) => s !== size);
    onChange({ size: updated.join(',') });
  };

  const handleColor = (color, checked) => {
    const current = filters.color ? filters.color.split(',') : [];
    const updated = checked ? [...current, color] : current.filter((c) => c !== color);
    onChange({ color: updated.join(',') });
  };

  const activeBrands = filters.brand ? filters.brand.split(',') : [];
  const activeSizes = filters.size ? filters.size.split(',') : [];
  const activeColors = filters.color ? filters.color.split(',') : [];

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h6 className="fw-bold mb-0">Filters</h6>
        <Button variant="link" size="sm" className="p-0 text-muted" onClick={onReset}>
          Clear all
        </Button>
      </div>

      <Accordion defaultActiveKey={['0', '1', '2', '3']} alwaysOpen flush>
        {/* Brand */}
        <Accordion.Item eventKey="0">
          <Accordion.Header>Brand</Accordion.Header>
          <Accordion.Body className="ps-0 pe-0">
            {brands.map((brand) => (
              <Form.Check
                key={brand}
                type="checkbox"
                id={`brand-${brand}`}
                label={brand}
                checked={activeBrands.includes(brand)}
                onChange={(e) => handleBrand(brand, e.target.checked)}
                className="mb-2"
              />
            ))}
          </Accordion.Body>
        </Accordion.Item>

        {/* Size */}
        <Accordion.Item eventKey="1">
          <Accordion.Header>Size</Accordion.Header>
          <Accordion.Body className="ps-0 pe-0">
            <div className="d-flex flex-wrap gap-2">
              {sizes.map((size) => (
                <button
                  key={size}
                  className={`size-btn ${activeSizes.includes(size) ? 'active' : ''}`}
                  onClick={() => handleSize(size, !activeSizes.includes(size))}
                >
                  {size}
                </button>
              ))}
            </div>
          </Accordion.Body>
        </Accordion.Item>

        {/* Color */}
        <Accordion.Item eventKey="2">
          <Accordion.Header>Color</Accordion.Header>
          <Accordion.Body className="ps-0 pe-0">
            <div className="d-flex flex-wrap gap-3">
              {colors.map((color) => (
                <div key={color} className="text-center" style={{ width: 48 }}>
                  <button
                    className={`color-btn ${activeColors.includes(color) ? 'active' : ''}`}
                    style={{ background: color.toLowerCase() }}
                    onClick={() => handleColor(color, !activeColors.includes(color))}
                    title={color}
                    aria-label={`Filter by ${color}`}
                  />
                  <div className="mt-1" style={{ fontSize: '0.65rem', color: '#666' }}>
                    {color}
                  </div>
                </div>
              ))}
            </div>
          </Accordion.Body>
        </Accordion.Item>

        {/* Price Range */}
        <Accordion.Item eventKey="3">
          <Accordion.Header>Price Range</Accordion.Header>
          <Accordion.Body className="ps-0 pe-0">
            <div className="d-flex justify-content-between mb-2 small text-muted">
              <span>${filters.minPrice || 0}</span>
              <span>${filters.maxPrice || 300}</span>
            </div>
            <Form.Range
              min={0}
              max={300}
              step={10}
              value={filters.maxPrice || 300}
              onChange={(e) => onChange({ maxPrice: e.target.value })}
              aria-label="Maximum price"
            />
            <div className="text-center small text-muted">Up to ${filters.maxPrice || 300}</div>
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>
    </div>
  );
};

export default FilterSidebar;
