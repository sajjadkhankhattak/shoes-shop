const ColorSelector = ({ colors = [], selectedColor, onSelect }) => {
  return (
    <div className="mb-4">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <span className="fw-semibold small">
          Color: <span className="text-muted fw-normal">{selectedColor}</span>
        </span>
      </div>
      <div className="d-flex gap-3">
        {colors.map((color) => (
          <button
            key={color}
            type="button"
            className={`color-btn ${selectedColor === color ? 'active' : ''}`}
            style={{ background: color.toLowerCase() }}
            onClick={() => onSelect(color)}
            title={color}
            aria-label={`Select color ${color}`}
          />
        ))}
      </div>
    </div>
  );
};

export default ColorSelector;
