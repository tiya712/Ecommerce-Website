import React from 'react';
import ProductCard from './ProductCard';

const ProductsGrid = ({ products, onProductClick }) => (
  <div className="products-grid">
    {products.map(product => (
      <ProductCard 
        key={product.id} 
        product={product} 
        onProductClick={onProductClick}
      />
    ))}
  </div>
);

export default ProductsGrid;