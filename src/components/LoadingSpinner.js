import React from 'react';
import { Loader } from 'lucide-react';

const LoadingSpinner = () => (
  <div className="loading-container">
    <div className="loading-content">
      <Loader className="loading-spinner" />
      <p className="loading-text">Loading products...</p>
    </div>
  </div>
);

export default LoadingSpinner;