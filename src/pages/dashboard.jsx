import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { API_ENDPOINTS, getAuthHeaders } from '../config/api';
import { ProductList } from '../components/ProductList';
import { ProductForm } from '../components/ProductForm';
import '../styles/Dashboard.css';

export const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    limit: 5,
    totalData: 0,
    totalPage: 0,
  });
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const fetchProducts = async (page = 1) => {
    try {
      setLoading(true);
      setError('');
      const response = await fetch(
        `${API_ENDPOINTS.PRODUCTS}?page=${page}&limit=${pagination.limit}`,
        {
          method: 'GET',
          headers: getAuthHeaders(),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch products');
      }

      setProducts(data.data);
      if (data.pagination) {
        setPagination(data.pagination);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(pagination.currentPage);
  }, []);

  const handleAddProduct = () => {
    setEditingProduct(null);
    setShowForm(true);
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingProduct(null);
  };

  const handleProductSaved = () => {
    handleCloseForm();
    fetchProducts(1);
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }

    try {
      const response = await fetch(API_ENDPOINTS.DELETE_PRODUCT(id), {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error('Failed to delete product');
      }

      fetchProducts(1);
    } catch (err) {
      setError(err.message);
    }
  };

  const handlePageChange = (newPage) => {
    fetchProducts(newPage);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      {/* Navbar - Fixed with Logout */}
      <nav className="dashboard-navbar">
        <div className="navbar-content">
          <div className="navbar-brand">
            <i className="fas fa-shopping-bag"></i>
            <span>Product Manager</span>
          </div>
          <div className="navbar-user">
            <span className="user-welcome">Welcome, {user?.fullname || 'User'}</span>
            <button onClick={handleLogout} className="logout-btn">
              <i className="fas fa-sign-out-alt"></i>
              <span>Logout</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="dashboard-content">
        {/* Header Section */}
        <div className="dashboard-header">
          <div className="header-content">
            <h1 className="page-title">Products Management</h1>
            <button
              onClick={handleAddProduct}
              className="add-product-btn"
            >
              <i className="fas fa-plus"></i>
              <span>Add New Product</span>
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="error-message">
            <div className="alert-content">
              <span>{error}</span>
              <button
                type="button"
                className="close-btn"
                onClick={() => setError('')}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
          </div>
        )}

        {/* Product Form Modal */}
        {showForm && (
          <ProductForm
            product={editingProduct}
            onClose={handleCloseForm}
            onSaved={handleProductSaved}
          />
        )}

        {/* Products List */}
        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <span>Loading...</span>
          </div>
        ) : products.length === 0 ? (
          <div className="empty-state">
            <i className="fas fa-box-open"></i>
            <p>No products found</p>
          </div>
        ) : (
          <>
            <ProductList
              products={products}
              onEdit={handleEditProduct}
              onDelete={handleDeleteProduct}
            />

            {/* Pagination */}
            {pagination.totalPage > 1 && (
              <div className="pagination-container">
                <div className="pagination-content">
                  <button
                    className="pagination-btn"
                    onClick={() => handlePageChange(pagination.currentPage - 1)}
                    disabled={pagination.currentPage === 1}
                  >
                    <i className="fas fa-chevron-left"></i>
                    Previous
                  </button>
                  
                  <div className="page-numbers">
                    {[...Array(pagination.totalPage)].map((_, i) => (
                      <button
                        key={i + 1}
                        className={`page-btn ${pagination.currentPage === i + 1 ? 'active' : ''}`}
                        onClick={() => handlePageChange(i + 1)}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>

                  <button
                    className="pagination-btn"
                    onClick={() => handlePageChange(pagination.currentPage + 1)}
                    disabled={pagination.currentPage === pagination.totalPage}
                  >
                    Next
                    <i className="fas fa-chevron-right"></i>
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};