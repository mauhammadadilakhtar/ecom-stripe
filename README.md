# ShopPay

## Run locally

1. Install dependencies:
   ```bash
   npm.cmd install
   ```
2. Copy `.env.example` to `.env` and set your Stripe **test** secret key:
   ```powershell
   Copy-Item .env.example .env
   ```
   Set `STRIPE_SECRET_KEY` in `.env` to the test secret key from your Stripe Dashboard. Never put this key in frontend code or commit `.env`.
3. Start the frontend and checkout API:
   ```bash
   npm.cmd run dev
   ```
4. Open the Vite URL shown in the terminal.

The checkout API creates a Stripe Checkout Session from the server-side product catalog, including every selected product and quantity. Cart prices are taken from `src/data/products.js`; changing a product's price there changes the amount used for checkout. This dynamic checkout uses the Stripe API key rather than the old fixed Payment Links.
