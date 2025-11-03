import React from 'react';
import '../styles/ProductList.css';

export const ProductList = ({ products, onEdit, onDelete }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="product-table-container">
      <div className="table-responsive">
        <table className="table table-striped table-hover product-table">
          <thead className="table-dark">
            <tr>
              <th>PRODUCT</th>
              <th>PRODUCT NAME</th>
              <th>DESCRIPTION</th>
              <th>PRICE</th>
              <th>STOCK</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="product-table-row">
                <td className="product-image-cell">
                  {product.photo ? (
                    <img 
                      src={product.photo} 
                      alt={product.name}
                      className="product-table-image"
                    />
                  ) : (
                    <div className="product-image-placeholder-table">
                      <i className="fas fa-image"></i>
                    </div>
                  )}
                </td>
                <td className="product-name-cell">
                  <strong>{product.name}</strong>
                </td>
                <td className="product-description-cell">
                  <span className="text-muted">
                    {product.description || 'No description'}
                  </span>
                </td>
                <td className="product-price-cell">
                  <strong>{formatPrice(product.price)}</strong>
                </td>
                <td className="product-stock-cell">
                  <span className="stock-badge in-stock">
                    {product.stock} IN STOCK
                  </span>
                </td>
                <td className="product-actions-cell">
                  <div className="action-buttons">
                    <button
                      onClick={() => onEdit(product)}
                      className="btn-edit"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(product.id)}
                      className="btn-delete"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};