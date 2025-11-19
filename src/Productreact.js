import React, { useState } from "react";

export default function ProductPage() {
  const [search, setSearch] = useState("");

  const products = [
    { id: 1, name: "", category: "", expiry: "", cost: 120 },
    { id: 2, name: "", category: "", expiry: "", cost: 180 },
  ];

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {/* ------------------ PAGE UI ------------------ */}
      <div className="page-layout">

        {/* Header */}
        <header className="header-container">
          <div className="logo-box">LOGO</div>

          <div className="nav-links">
            <span>Products</span>
            <span>Add products</span>
            <span className="cart-icon">🛒</span>
          </div>
        </header>

        <h2>Products</h2>

        {/* Search */}
        <div className="search-box">
          <input
            type="text"
            placeholder="Search product by name or category"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <span className="search-icon">🔍</span>
        </div>

        {/* Table */}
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
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center" }}>
                    No products found
                  </td>
                </tr>
              ) : (
                filtered.map((p, index) => (
                  <tr key={p.id}>
                    <td>{index + 1}</td>
                    <td>{p.name}</td>
                    <td>{p.category}</td>
                    <td>{p.expiry}</td>
                    <td>{p.cost}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ------------------ CSS ------------------ */}
      <style>{`
        .page-layout {
          font-family: Arial, sans-serif;
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
          border: 1px solid #ccc;
          box-shadow: 0 0 10px rgba(0,0,0,0.1);
        }

        .header-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px 0;
          border-bottom: 2px solid #000;
          margin-bottom: 20px;
        }

        .logo-box {
          border: 1px solid #000;
          padding: 8px 15px;
          font-weight: bold;
        }

        .nav-links span {
          margin-left: 20px;
          cursor: pointer;
          color: #555;
          font-size: 1.1em;
        }

        .cart-icon {
          font-size: 1.2em;
        }

        /* Search */
        .search-box {
          display: flex;
          align-items: center;
          width: 100%;
          margin-bottom: 20px;
          border: 1px solid #ccc;
        }

        .search-box input {
          width: 100%;
          padding: 10px;
          border: none;
          outline: none;
        }

        .search-icon {
          padding: 10px;
          cursor: pointer;
        }

        /* Table */
        .table-wrapper {
          overflow-x: auto;
        }

        table {
          width: 100%;
          border-collapse: collapse;
        }

        table th, table td {
          border: 1px solid #ccc;
          padding: 12px 15px;
          text-align: left;
        }

        table th {
          background-color: #f4f4f4;
          text-align: center;
        }

        table td:nth-child(1) {
          text-align: center;
          width: 10%;
        }
        table td:nth-child(2) { width: 30%; }
        table td:nth-child(3) { width: 20%; }
        table td:nth-child(4) { width: 20%; }
        table td:nth-child(5) { width: 20%; text-align: right; }
      `}</style>
    </>
  );
}
