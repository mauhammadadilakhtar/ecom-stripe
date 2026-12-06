import React, { useState } from "react";
import { PRODUCTS } from "../data/products.js";

export default function Home({ addToCart }) {
  const [addedId, setAddedId] = useState(null);

  const handleAdd = (product) => {
    addToCart(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 900);
  };

  return (
    <main className="container">
      <h1 className="page-title">Products</h1>

      <div className="product-grid">
        {PRODUCTS.map((product) => (
          <div key={product.id} className="card">
            <div>
              <img
                src={product.image}
                alt={product.name}
                className="product-img"
              />
              <h2 className="product-name">{product.name}</h2>
              <p className="product-price">
                ${product.price}
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleAdd(product)}
              className="btn btn-primary"
            >
              {addedId === product.id ? "Added!" : "Add to Cart"}
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}