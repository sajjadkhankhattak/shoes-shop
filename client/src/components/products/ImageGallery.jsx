import { useState } from 'react';

const ImageGallery = ({ images = [], name = 'Product image' }) => {
  const [selectedImg, setSelectedImg] = useState(images[0] || '');

  const displayImages = images.length > 0 ? images : ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800'];
  const activeImage = selectedImg || displayImages[0];

  return (
    <div className="d-flex flex-column gap-3">
      {/* Main Image */}
      <div
        className="rounded-4 overflow-hidden bg-light shadow-sm position-relative"
        style={{ aspectRatio: '1/1' }}
      >
        <img
          src={activeImage}
          alt={name}
          className="w-100 h-100"
          style={{ objectFit: 'cover' }}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800';
          }}
        />
      </div>

      {/* Thumbnails */}
      {displayImages.length > 1 && (
        <div className="d-flex gap-2 overflow-auto pb-1">
          {displayImages.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedImg(img)}
              className="border-0 p-0 rounded-3 overflow-hidden flex-shrink-0"
              style={{
                width: 72,
                height: 72,
                outline: activeImage === img ? '2px solid #111' : '1px solid #ddd',
                outlineOffset: '2px',
                cursor: 'pointer'
              }}
            >
              <img src={img} alt={`${name} thumbnail ${idx + 1}`} className="w-100 h-100" style={{ objectFit: 'cover' }} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageGallery;
