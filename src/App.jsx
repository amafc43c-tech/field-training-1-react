import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { CartProvider, useCart } from './context/CartContext';
import { ThemeToggle } from './components/ThemeToggle';
import Catalog from './pages/Catalog';
import AddProductForm from './components/AddProductForm';
import { sampleProducts } from './data/sampleProducts';

const PRODUCTS_URL = 'https://fakestoreapi.com/products';

function NavigationBar({ isDarkMode, setIsDarkMode }) {
  const { state } = useCart();
  const totalItems = state.items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark px-4 mb-4 shadow-sm">
      <div className="container-fluid flex-wrap gap-2">
        <Link className="navbar-brand fw-bold" to="/">ReactStore SPA</Link>
        <div className="navbar-nav align-items-center gap-2 flex-row">
          <Link className="nav-link" to="/">Catalog</Link>
          <Link className="nav-link" to="/add-product">Add Product</Link>
          <Link className="nav-link" to="/cart">
            Cart <span className="badge bg-primary">{totalItems}</span>
          </Link>
          <ThemeToggle isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
        </div>
      </div>
    </nav>
  );
}

function CartPage() {
  const { state, dispatch } = useCart();
  const totalCost = state.items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const totalItems = state.items.reduce((acc, item) => acc + item.quantity, 0);

  if (state.items.length === 0) {
    return (
      <div className="text-center my-5">
        <h3>Your cart is empty</h3>
        <p className="text-body-secondary">Add some products from the catalog to see them here.</p>
        <Link className="btn btn-primary" to="/">Go to Catalog</Link>
      </div>
    );
  }

  return (
    <div className="row justify-content-center">
      <div className="col-lg-9">
        <div className="card shadow-sm border-0">
          <div className="card-body p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 className="mb-0">Shopping Cart ({totalItems} items)</h4>
              <button
                type="button"
                className="btn btn-outline-danger btn-sm"
                onClick={() => dispatch({ type: 'CLEAR_CART' })}
              >
                Clear All
              </button>
            </div>

            <ul className="list-group list-group-flush">
              {state.items.map(item => (
                <li
                  key={item.id}
                  className="list-group-item d-flex align-items-center gap-3 px-0"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="cart-thumb border rounded"
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src = `${import.meta.env.BASE_URL}placeholder.svg`;
                    }}
                  />
                  <div className="flex-grow-1">
                    <div className="fw-semibold">{item.title}</div>
                    <div className="small text-body-secondary text-capitalize">{item.category}</div>
                    <div className="small">
                      ${Number(item.price).toFixed(2)} x {item.quantity} ={' '}
                      <span className="fw-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: item.id })}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>

            <div className="d-flex justify-content-between align-items-center mt-4">
              <h5 className="mb-0">Total: ${totalCost.toFixed(2)}</h5>
              <Link className="btn btn-outline-secondary btn-sm" to="/">Continue Shopping</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    axios.get(PRODUCTS_URL)
      .then(res => {
        if (cancelled) return;
        setProducts(res.data);
        setNotice('');
        setLoading(false);
      })
      .catch(err => {
        if (cancelled) return;
        console.error('API Error:', err);
        setProducts(sampleProducts);
        setNotice('Could not reach the FakeStore API, so the catalog is showing bundled sample products.');
        setLoading(false);
      });

    return () => { cancelled = true; };
  }, [reloadKey]);

  const handleRetry = () => {
    setLoading(true);
    setNotice('');
    setReloadKey(key => key + 1);
  };

  const handleAddProduct = (newProduct) => {
    setProducts(prev => [newProduct, ...prev]);
  };

  return (
    <CartProvider>
      <Router basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <div className="app-shell" data-bs-theme={isDarkMode ? 'dark' : 'light'}>
          <NavigationBar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
          <div className="container pb-5">
            <Routes>
              <Route
                path="/"
                element={
                  <Catalog
                    products={products}
                    loading={loading}
                    notice={notice}
                    onRetry={handleRetry}
                  />
                }
              />
              <Route path="/add-product" element={<AddProductForm onAddProduct={handleAddProduct} />} />
              <Route path="/cart" element={<CartPage />} />
              <Route
                path="*"
                element={
                  <div className="text-center my-5">
                    <h3>404 - Page not found</h3>
                    <Link className="btn btn-primary mt-2" to="/">Back to Catalog</Link>
                  </div>
                }
              />
            </Routes>
          </div>
        </div>
      </Router>
    </CartProvider>
  );
}
