import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Checkout({ cart, updateQty, removeItem }) {
  const [email, setEmail] = useState("");
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const startCheckout = async (items) => {
    setCheckoutError("");
    setIsCheckingOut(true);
    

    
      window.location.href=`https://buy.stripe.com/test_cNi00j7cL5gP0563nI28800?prefilled_amount=${totalAmount*100}`
      // const response = await fetch("/api/checkout", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({
      //     email: email.trim(),
      //     items: items.map(({ id, qty }) => ({ id, qty })),
      //   }),
      // });
      // const responseText = await response.text();
      // if (!responseText.trim()) {
      //   throw new Error(
      //     `Checkout API returned an empty response (HTTP ${response.status}). Stop the old dev server and run npm.cmd run dev.`
      //   );
      // }

      // let result;
      // try {
      //   result = JSON.parse(responseText);
      // } catch {
      //   throw new Error(
      //     `Checkout API returned an invalid response (HTTP ${response.status}). Restart with npm.cmd run dev and use the URL it prints.`
      //   );
      // }

    //   if (!result || typeof result !== "object" || Array.isArray(result)) {
    //     throw new Error("Checkout API returned an invalid JSON response.");
    //   }
    //   if (!response.ok) {
    //     throw new Error(result.error || "Unable to start checkout.");
    //   }
    //   if (typeof result.url !== "string") {
    //     throw new Error("Checkout did not return a Stripe URL.");
    //   }

    //   window.location.assign(result.url);
    // } catch (error) {
    //   setCheckoutError(
    //     error instanceof TypeError
    //       ? "Unable to reach the checkout API. Run npm.cmd run dev and use the URL it prints."
    //       : error instanceof Error
    //         ? error.message
    //         : "Unable to start checkout."
    //   );
    //   setIsCheckingOut(false);
    // }
  // };
    }

  if (cart.length === 0) {
    return (
      <main className="container empty-cart">
        <h1 className="page-title">Your Cart is Empty</h1>
        <p className="muted-text">
          Pehle products add karein, phir checkout par aayein.
        </p>
        <Link
          to="/"
          className="btn btn-primary btn-back"
        >
          Back to Products
        </Link>
      </main>
    );
  }

  return (
    <main className="container">
      <h1 className="page-title">Checkout</h1>

      <div className="cart-list">
        {cart.map((item) => (
          <div
            key={item.id}
            className="cart-item"
          >
            <div className="cart-item-left">
              <img
                src={item.image}
                alt={item.name}
                className="cart-thumb"
              />
              <div>
                <h2 className="product-name">{item.name}</h2>
                <p className="cart-item-price">
                  ${item.price} × {item.qty} = ${item.price * item.qty}
                </p>
              </div>
            </div>

            <div className="qty-controls">
              <button
                type="button"
                onClick={() => updateQty(item.id, -1)}
                className="btn btn-sm btn-qty"
              >
                -
              </button>
              <span className="quantity">{item.qty}</span>
              <button
                type="button"
                onClick={() => updateQty(item.id, 1)}
                className="btn btn-sm btn-qty"
              >
                +
              </button>
              <button
                type="button"
                onClick={() => startCheckout([item])}
                disabled={isCheckingOut}
                className="btn btn-sm btn-pay"
              >
                {isCheckingOut ? "Opening..." : "Pay Item"}
              </button>
              <button
                type="button"
                onClick={() => removeItem(item.id)}
                className="btn btn-sm btn-danger"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="summary-box">
        <label className="field-label">
          Customer Email (Optional)
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="name@example.com"
          className="input"
        />

        <div className="total-row">
          <span>Total</span>
          <span className="total-amount">
            ${totalAmount}
          </span>
        </div>

        {checkoutError && (
          <p role="alert" className="error-message">
            {checkoutError}
          </p>
        )}

        <button
          type="button"
          onClick={() => startCheckout(cart)}
          disabled={isCheckingOut}
          className="btn btn-primary btn-pay-full"
        >
          {isCheckingOut ? "Opening Stripe Checkout..." : `Pay Full Cart ($${totalAmount})`}
        </button>
      </div>
    </main>
  );
}