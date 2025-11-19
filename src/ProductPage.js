import React from 'react';
import './ProductManagment.css'; 


const DUMMY_PRODUCTS = [
  // { no: 1, name: 'Laptop', category: 'Finished', expiry: '2025-12-31', cost: '1,200.00' }
];

const ProductManagement = () => {
  return (
    <div className="page-layout">
      {/* 1. Header Component */}
      <header className="header-container">
        <div className="logo-box">
          LOGO
        </div>
        <nav className="nav-links">
          <span>Products</span>
          <span>Add products</span>
          <span className="cart-icon">🛒</span>
        </nav>
      </header>

      <div className="main-content-area">
        
        {/* 2. Add New Product Form */}
        <section className="add-product-container">
          <h2>Add new product</h2>
          
          <div className="form-grid">
            
            {/* Field 1: Name of product */}
            <div className="form-field">
              <label>Name of product</label>
              <input type="text" placeholder="" />
              <small>Alpha-numeric only with space allowed</small>
            </div>

            {/* Field 2: Category (Using an input for visual matching) */}
            <div className="form-field">
              <label>Category</label>
              <input type="text" value="Finished/Semi-finished/Raw material" readOnly className="category-input" />
            </div>

            {/* Field 3: Expiry date */}
            <div className="form-field">
              <label>Expiry date</label>
              <div className="input-with-icon">
                <input type="date" defaultValue="2025-11-20" /> 
                <span className="calendar-icon">🗓</span>
              </div>
              <small>Only future date allowed</small>
            </div>

            {/* Field 4: Product cost */}
            <div className="form-field">
              <label>Product cost</label>
              <div className="input-with-prefix">
                <span className="prefix">$</span>
                <input type="number" placeholder="3,000" />
              </div>
              <small>Only numbers with decimals allowed</small>
            </div>
          </div>

          {/* Buttons */}
          <div className="form-buttons">
            <button className="save-button">Save</button>
            <button className="reset-button">Reset</button>
          </div>
        </section>

        <hr />

        {/* 3. Product Table */}
        <section className="all-products-container">
          <h3>All products</h3>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>No.</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Expiry date</th>
                  <th>Cost</th>
                </tr>
              </thead>
              <tbody>
                {DUMMY_PRODUCTS.length === 0 ? (
                 
                  <tr>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                  </tr>
                ) : (
                  DUMMY_PRODUCTS.map((product, index) => (
                    <tr key={index}>
                      <td>{product.no}</td>
                      <td>{product.name}</td>
                      <td>{product.category}</td>
                      <td>{product.expiry}</td>
                      <td>${product.cost}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProductManagement;