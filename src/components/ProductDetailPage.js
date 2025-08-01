import React, { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { api } from '../services/api';
import LoadingSpinner from './LoadingSpinner';

const ProductDetailPage = ({ productId, onBackClick }) => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        const productData = await api.fetchProduct(productId);
        setProduct(productData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      loadProduct();
    }
  }, [productId]);

  if (loading) return <LoadingSpinner />;
  
  if (error) {
    return (
      <div className="product-detail-container">
        <button 
          onClick={onBackClick}
          className="back-button"
        >
          <ArrowLeft className="back-icon" />
          Back to Products
        </button>
        <div className="error-container">
          <p className="error-text">Error: {error}</p>
        </div>
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="product-detail-container">
      <button 
        onClick={onBackClick}
        className="back-button"
      >
        <ArrowLeft className="back-icon" />
        Back to Products
      </button>

      <div className="product-detail-grid">
        <div className="product-detail-image-container">
          <img 
            src={product.image} 
            alt={product.title}
            className="product-detail-image"
          />
        </div>

        <div className="product-detail-info">
          <div>
            <p className="product-detail-category">
              {product.category}
            </p>
            <h1 className="product-detail-title">
              {product.title}
            </h1>
            <p className="product-detail-price">
              ${product.price}
            </p>
          </div>

          <div>
            <h2 className="product-description-title">Description</h2>
            <p className="product-description">
              {product.description}
            </p>
          </div>

          {product.rating && (
            <div className="product-rating-section">
              <h3 className="product-rating-title">Customer Rating</h3>
              <div className="product-rating-container">
                <span className="product-rating-stars">
                  {product.rating.rate}★
                </span>
                <span className="product-rating-count">
                  ({product.rating.count} reviews)
                </span>
              </div>
            </div>
          )}

          <button className="add-to-cart-button">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
