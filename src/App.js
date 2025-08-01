import React, { useState } from 'react';
import ProductListPage from './components/ProductListPage';
import ProductDetailPage from './components/ProductDetailPage';
import './index.css'; // Import the CSS file

const App = () => {
  const [currentView, setCurrentView] = useState('products');
  const [selectedProductId, setSelectedProductId] = useState(null);

  const handleProductClick = (productId) => {
    setSelectedProductId(productId);
    setCurrentView('detail');
  };

  const handleBackClick = () => {
    setCurrentView('products');
    setSelectedProductId(null);
  };

  return (
    <div className="app">
      {currentView === 'products' ? (
        <ProductListPage onProductClick={handleProductClick} />
      ) : (
        <ProductDetailPage 
          productId={selectedProductId} 
          onBackClick={handleBackClick} 
        />
      )}
    </div>
  );
};

export default App;