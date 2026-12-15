import React from 'react';

const FALLBACK_IMAGE = `${import.meta.env.BASE_URL}placeholder.svg`;

const ProductCard = ({ title, price, originalPrice, category, image, description, children }) => {
  const discount = originalPrice > price
    ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

  return (
    <div className="card h-100 shadow-sm border-0">
      <img
        src={image || FALLBACK_IMAGE}
        className="card-img-top p-3"
        alt={title}
        style={{ height: '200px', objectFit: 'contain' }}
        onError={(event) => { event.currentTarget.src = FALLBACK_IMAGE; }}
      />
      <div className="card-body d-flex flex-column">
        <span className="badge bg-secondary mb-2 align-self-start text-capitalize">{category}</span>
        <h6 className="card-title text-truncate" title={title}>{title}</h6>
        {description && <p className="card-text small text-body-secondary text-clamp-2">{description}</p>}
        <div className="mt-auto pt-2">
          <div className="d-flex align-items-center justify-content-between">
            <div>
              <span className="h5 text-primary fw-bold mb-0">${Number(price).toFixed(2)}</span>
              {originalPrice > price && (
                <span className="text-muted text-decoration-line-through ms-2 small">
                  ${Number(originalPrice).toFixed(2)}
                </span>
              )}
            </div>
            {discount > 0 && <span className="badge bg-danger">-{discount}%</span>}
          </div>
          {children && <div className="mt-3">{children}</div>}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
