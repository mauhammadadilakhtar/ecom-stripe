import "dotenv/config";
import express from "express";
import Stripe from "stripe";
import { PRODUCTS } from "../src/data/products.js";

const app = express();
const port = Number(process.env.API_PORT || 4242);
const appUrl = (process.env.APP_URL || "http://localhost:5173").replace(/\/$/, "");
const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY)
  : null;
const productsById = new Map(PRODUCTS.map((product) => [product.id, product]));

const getReturnUrl = (req) => {
  const origin = req.get("origin");
  if (
    process.env.NODE_ENV !== "production" &&
    origin &&
    /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)
  ) {
    return origin;
  }
  return appUrl;
};

app.use(express.json({ limit: "10kb" }));

app.get("/api/checkout/session/:sessionId", async (req, res) => {
  if (!stripe) {
    return res.status(503).json({
      error: "Stripe is not configured. Add STRIPE_SECRET_KEY to your .env file.",
    });
  }

  const { sessionId } = req.params;
  if (!/^cs_(test|live)_[A-Za-z0-9_]+$/.test(sessionId)) {
    return res.status(400).json({ error: "Stripe checkout session ID is invalid." });
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    return res.json({
      paymentStatus: session.payment_status,
      amountTotal: session.amount_total,
      currency: session.currency,
      customerEmail: session.customer_details?.email || session.customer_email,
    });
  } catch (error) {
    console.error("Stripe Checkout session verification failed:", error);
    return res.status(502).json({
      error: "Unable to verify this Stripe payment. Please try again.",
    });
  }
});

app.post("/api/checkout", async (req, res) => {
  if (!stripe) {
    return res.status(503).json({
      error: "Stripe is not configured. Add STRIPE_SECRET_KEY to your .env file.",
    });
  }

  const { items, email } = req.body ?? {};
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "Add at least one product to the cart." });
  }

  const quantities = new Map();
  for (const item of items) {
    if (
      !Number.isSafeInteger(item?.id) ||
      !Number.isSafeInteger(item?.qty) ||
      item.qty < 1
    ) {
      return res.status(400).json({ error: "Cart item or quantity is invalid." });
    }

    if (!productsById.has(item.id)) {
      return res.status(400).json({ error: "Cart contains an unknown product." });
    }

    const quantity = (quantities.get(item.id) || 0) + item.qty;
    if (!Number.isSafeInteger(quantity)) {
      return res.status(400).json({ error: "Cart quantity is too large." });
    }
    quantities.set(item.id, quantity);
  }

  const customerEmail = typeof email === "string" ? email.trim() : "";
  if (
    customerEmail &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)
  ) {
    return res.status(400).json({ error: "Enter a valid email address." });
  }

  const lineItems = Array.from(quantities, ([id, quantity]) => {
    const product = productsById.get(id);
    return {
      price_data: {
        currency: "usd",
        unit_amount: Math.round(product.price * 100),
        product_data: { name: product.name },
      },
      quantity,
    };
  });

  try {
    const returnUrl = getReturnUrl(req);
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      success_url: `${returnUrl}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${returnUrl}/checkout?checkout=cancelled`,
      ...(customerEmail ? { customer_email: customerEmail } : {}),
    });

    if (!session.url) {
      return res.status(502).json({ error: "Stripe did not return a checkout URL." });
    }

    return res.json({ url: session.url });
  } catch (error) {
    console.error("Stripe Checkout session creation failed:", error);
    return res.status(502).json({
      error: "Stripe could not start checkout. Check your Stripe configuration and try again.",
    });
  }
});

app.listen(port, "127.0.0.1", () => {
  console.log(`Stripe checkout API listening on http://127.0.0.1:${port}`);
});
