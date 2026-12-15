import React from 'react';
import ProductCard from './ProductCard';

const sampleProducts = [
  {
    id: 1,
    title: 'Fjallraven Backpack',
    price: 109.95,
    originalPrice: 129.95,
    category: "men's clothing",
    image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg'
  },
  {
    id: 2,
    title: 'Mens Casual Slim Fit',
    price: 22.3,
    originalPrice: 25.0,
    category: "men's clothing",
    image: 'https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879_.jpg'
  }
];

export default function ProductList() {
  return (
    <div className="row">
      {sampleProducts.map(product => (
        <div key={product.id} className="col-md-4 col-sm-6 mb-4">
          <ProductCard
            title={product.title}
            price={product.price}
            originalPrice={product.originalPrice}
            category={product.category}
            image={product.image}
          />
        </div>
      ))}
    </div>
  );
}
