import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import ProductList from '../components/ProductList';
import { QuantityTracker } from '../components/QuantityTracker';
import { useCart } from '../context/CartContext';

const categories = ['all', "men's clothing", "women's clothing", 'jewelery', 'electronics'];

export default function Catalog({ products, loading, notice, onRetry }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [quantities, setQuantities] = useState({});
  const [lastAdded, setLastAdded] = useState('');
  const [showStaticList, setShowStaticList] = useState(false);
  const { dispatch } = useCart();

  const quantityFor = (id) => quantities[id] || 1;

  const setQuantityFor = (id, nextQuantity) => {
    setQuantities(prev => ({ ...prev, [id]: nextQuantity }));
  };

  const handleAddToCart = (product) => {
    const quantity = quantityFor(product.id);
    for (let i = 0; i < quantity; i += 1) {
      dispatch({ type: 'ADD_ITEM', payload: product });
    }
    setLastAdded(`Added ${quantity} x "${product.title}" to the cart.`);
    setQuantityFor(product.id, 1);
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' ||
      product.category.toLowerCase() === selectedCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
        <div>
          <h3 className="mb-1">Product Catalog</h3>
          <p className="text-body-secondary small mb-0">
            {loading ? 'Loading products...' : `${filteredProducts.length} of ${products.length} products`}
          </p>
        </div>
        <input
          type="search"
          className="form-control"
          style={{ maxWidth: '320px' }}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search products by title..."
          aria-label="Search products"
        />
      </div>

      <div className="d-flex flex-wrap gap-2 mb-4">
        {categories.map(cat => (
          <button
            key={cat}
            type="button"
            className={`btn btn-sm text-capitalize ${selectedCategory === cat ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat === 'all' ? 'All' : cat}
          </button>
        ))}
      </div>

      {lastAdded && (
        <div className="alert alert-success d-flex justify-content-between align-items-center py-2">
          <span>{lastAdded}</span>
          <button type="button" className="btn-close" onClick={() => setLastAdded('')} aria-label="Close" />
        </div>
      )}

      {loading && (
        <div className="d-flex align-items-center gap-2 text-body-secondary my-5">
          <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
          <span>Loading live products from the FakeStore API...</span>
        </div>
      )}

      {!loading && notice && (
        <div className="alert alert-warning d-flex justify-content-between align-items-center">
          <span>{notice}</span>
          {onRetry && (
            <button type="button" className="btn btn-sm btn-link fw-semibold" onClick={onRetry}>
              Try again
            </button>
          )}
        </div>
      )}

      {!loading && filteredProducts.length === 0 && (
        <p className="text-body-secondary my-5">No products match your search or category filter.</p>
      )}

      {!loading && filteredProducts.length > 0 && (
        <div className="row">
          {filteredProducts.map(p => (
            <div key={p.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
              <ProductCard
                title={p.title}
                price={p.price}
                originalPrice={p.originalPrice || Math.round(p.price * 1.15 * 100) / 100}
                category={p.category}
                image={p.image}
                description={p.description}
              >
                <div className="d-flex justify-content-between align-items-center gap-2">
                  <QuantityTracker
                    value={quantityFor(p.id)}
                    onChange={(next) => setQuantityFor(p.id, next)}
                  />
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => handleAddToCart(p)}
                  >
                    Add to Cart
                  </button>
                </div>
              </ProductCard>
            </div>
          ))}
        </div>
      )}

      <hr className="my-5" />

      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h5 className="mb-0">Static components demo</h5>
          <p className="text-body-secondary small mb-0">
            ProductList renders a hard-coded array with .map() and prop-driven ProductCard.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-outline-secondary btn-sm"
          onClick={() => setShowStaticList(prev => !prev)}
        >
          {showStaticList ? 'Hide' : 'Show'}
        </button>
      </div>

      {showStaticList && <ProductList />}
    </div>
  );
}
