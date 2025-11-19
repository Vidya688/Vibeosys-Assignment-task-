import React, { useState } from "react";

export default function ProductPage() {
  const [cartCount, setCartCount] = useState(0);

  const products = [
    { id: 1, name: "Product 1", category: "Category 1", price: 2300 },
    { id: 2, name: "Product 2", category: "Category 2", price: 2300 },
    { id: 3, name: "Product 3", category: "Category 2", price: 2300 },
    { id: 4, name: "Product 4", category: "Category 5", price: 2300 },
    { id: 5, name: "Product 5", category: "Category 1", price: 2300 },
    { id: 6, name: "Product 6", category: "Category 2", price: 2300 },
  ];

  const addToCart = () => {
    setCartCount(cartCount + 1);
  };

  return (
    <>
      <div className="page">

        {/* HEADER */}
        <header className="header">
          <div className="logo">LOGO</div>

          <div className="header-right">
            <span className="nav">Products</span>
            <span className="nav">Add products</span>
            <span className="cart-icon">🛒 {cartCount} Items in cart</span>
          </div>
        </header>

        {/* Title */}
        <h2 className="title">Add product to cart</h2>

        {/* PRODUCT GRID */}
        <div className="grid">
          {products.map((p) => (
            <div key={p.id} className="card">
              <h3 className="pname">{p.name}</h3>

              <div className="category">{p.category}</div>

              <p className="price">$ {p.price}</p>

              <button className="add-btn" onClick={addToCart}>
                Add 🛒
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* CSS */}
      <style>{`
        .page {
          max-width: 1100px;
          margin: 20px auto;
          padding: 20px;
          border: 2px solid #000;
          font-family: Arial, sans-serif;
        }

        .header {
          border-bottom: 2px solid #000;
          padding: 15px 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          border: 1px solid #000;
          padding: 8px 15px;
          font-size: 20px;
          font-weight: bold;
        }

        .header-right .nav {
          margin-left: 25px;
          font-size: 17px;
          cursor: pointer;
        }

        .cart-icon {
          margin-left: 20px;
          font-size: 16px;
        }

        .title {
          margin-top: 20px;
          margin-bottom: 20px;
        }

        /* GRID */
        .grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 25px;
        }

        /* CARD */
        .card {
          border: 2px solid #000;
          padding: 20px;
          border-radius: 10px;
          text-align: left;
        }

        .pname {
          margin-top: 0;
        }

        .category {
          display: inline-block;
          background: #f2f2f2;
          padding: 5px 12px;
          border-radius: 8px;
          border: 1px solid #b5b5b5;
          margin-bottom: 15px;
        }

        .price {
          font-size: 18px;
          margin-bottom: 15px;
        }

        .add-btn {
          background: #57c9f1;
          border: none;
          padding: 10px 20px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 16px;
        }

        .add-btn:hover {
          background: #38b9e6;
        }
      `}</style>
    </>
  );
}
