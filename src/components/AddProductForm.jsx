import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const FALLBACK_IMAGE = `${import.meta.env.BASE_URL}placeholder.svg`;

export default function AddProductForm({ onAddProduct }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '', price: '', category: "men's clothing", image: '', description: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const title = formData.title.trim();
    const price = parseFloat(formData.price);

    if (!title || !formData.price) {
      setError('Please fill in title and price.');
      return;
    }
    if (Number.isNaN(price) || price <= 0) {
      setError('Price must be a positive number.');
      return;
    }

    const newProduct = {
      ...formData,
      title,
      id: Date.now(),
      price,
      originalPrice: Math.round(price * 1.15 * 100) / 100,
      image: formData.image.trim() || FALLBACK_IMAGE
    };

    onAddProduct(newProduct);
    navigate('/');
  };

  return (
    <div className="row justify-content-center">
      <div className="col-lg-7">
        <div className="card shadow-sm border-0">
          <div className="card-body p-4">
            <h4 className="mb-1">Add a new product</h4>
            <p className="text-body-secondary small mb-4">
              The new product is added to the top of the catalog right after saving.
            </p>

            {error && <div className="alert alert-danger py-2">{error}</div>}

            <form onSubmit={handleSubmit} noValidate>
              <div className="mb-3">
                <label className="form-label" htmlFor="title">Title</label>
                <input
                  id="title"
                  type="text"
                  className="form-control"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Fjallraven Backpack"
                  required
                />
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label" htmlFor="price">Price ($)</label>
                  <input
                    id="price"
                    type="number"
                    step="0.01"
                    min="0"
                    className="form-control"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="109.95"
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label" htmlFor="category">Category</label>
                  <select
                    id="category"
                    className="form-select"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                  >
                    <option value="men's clothing">Men&apos;s Clothing</option>
                    <option value="women's clothing">Women&apos;s Clothing</option>
                    <option value="jewelery">Jewelery</option>
                    <option value="electronics">Electronics</option>
                  </select>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label" htmlFor="image">Image URL</label>
                <input
                  id="image"
                  type="url"
                  className="form-control"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://example.com/product.jpg"
                />
                <div className="form-text">Leave it empty to use a placeholder image.</div>
              </div>

              <div className="mb-3">
                <label className="form-label" htmlFor="description">Description</label>
                <textarea
                  id="description"
                  className="form-control"
                  name="description"
                  rows="3"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Short description of the product"
                />
              </div>

              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-primary">Save &amp; View in Catalog</button>
                <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/')}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
