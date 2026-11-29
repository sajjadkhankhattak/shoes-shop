const SizeSelector = ({ sizes = [], selectedSize, onSelect }) => {
  return (
    <div className="mb-4">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <span className="fw-semibold small">Select Size (US)</span>
        <button type="button" className="btn btn-link text-muted p-0 small text-decoration-none">
          Size Guide
        </button>
      </div>
      <div className="d-flex flex-wrap gap-2">
        {sizes.map((size) => (
          <button
            key={size}
            type="button"
            className={`size-btn ${selectedSize === size ? 'active' : ''}`}
            onClick={() => onSelect(size)}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SizeSelector;
