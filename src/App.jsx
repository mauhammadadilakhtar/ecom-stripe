import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Checkout from "./pages/Checkout";
import PaymentSuccess from "./pages/PaymentSuccess";

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <nav className="navbar">
          <Link to="/" className="brand">
            MyStore
          </Link>
          <div className="nav-links">
            <Link to="/">
              Home
            </Link>
            <Link to="/checkout" className="btn btn-checkout">
              Checkout ({cartCount})
            </Link>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} />} />
          <Route
            path="/checkout"
            element={
              <Checkout
                cart={cart}
                updateQty={updateQty}
                removeItem={removeItem}
              />
            }
          />
          <Route path="/payment-success" element={<PaymentSuccess />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}