import React from 'react';
const ProductCard = ({ product, onProductClick }) => (
  <div 
    className="product-card"
    onClick={() => onProductClick(product.id)}
  >
    <div className="product-image-container">
      <img 
        src={product.image} 
        alt={product.title}
        className="product-image"
      />
    </div>
    <div className="product-info">
      <h3 className="product-title">
        {product.title}
      </h3>
      <p className="product-category">
        {product.category}
      </p>
      <p className="product-price">
        ${product.price}
      </p>
    </div>
  </div>
);

export default ProductCard;
