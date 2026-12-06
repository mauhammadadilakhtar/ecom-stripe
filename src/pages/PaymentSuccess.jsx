import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";

export default function PaymentSuccess() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [verification, setVerification] = useState({ status: "loading" });

  // useEffect(() => {
  //   let active = true;

  //   const verifyPayment = async () => {
  //     if (!sessionId) {
  //       setVerification({
  //         status: "error",
  //         message: "No Stripe checkout session was provided.",
  //       });
  //       return;
  //     }

  //     try {
  //       const response = await fetch(
  //         `/api/checkout/session/${encodeURIComponent(sessionId)}`
  //       );
  //       const responseText = await response.text();
  //       if (!responseText.trim()) {
  //         throw new Error("The payment verification service returned no response.");
  //       }

  //       let result;
  //       try {
  //         result = JSON.parse(responseText);
  //       } catch {
  //         throw new Error("The payment verification service returned an invalid response.");
  //       }

  //       if (!response.ok) {
  //         throw new Error(result.error || "Unable to verify this payment.");
  //       }

  //       if (!active) return;
  //       if (result.paymentStatus !== "paid") {
  //         setVerification({
  //           status: "unpaid",
  //           message: "Stripe has not confirmed this payment yet.",
  //         });
  //         return;
  //       }

  //       setVerification({ status: "paid", ...result });
  //     } catch (error) {
  //       if (!active) return;
  //       setVerification({
  //         status: "error",
  //         message:
  //           error instanceof Error
  //             ? error.message
  //             : "Unable to verify this payment.",
  //       });
  //     }
  //   };

  //   verifyPayment();
  //   return () => {
  //     active = false;
  //   };
  // }, [sessionId]);

  const isPaid = verification.status === "paid";
  const amount =
    isPaid &&
    verification.amountTotal !== null &&
    verification.currency
      ? new Intl.NumberFormat(undefined, {
          style: "currency",
          currency: verification.currency.toUpperCase(),
        }).format(verification.amountTotal / 100)
      : null;

  return (
    <main className="container success-page">
      <div className="success-box">
        <div className="success-icon">
          {isPaid ? (
            <CheckCircle2 className="h-11 w-11" />
          ) : (
            <ShieldCheck className="h-11 w-11" />
          )}
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
          <ShieldCheck className="h-3.5 w-3.5" />
          {verification.status === "loading"
            ? "Verifying payment"
            : isPaid
              ? "Payment verified"
              : "Payment not verified"}
        </span>

        <h1 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
          {verification.status === "loading"
            ? "Checking your payment..."
            : isPaid
              ? "Payment Successful!"
              : "Payment Could Not Be Confirmed"}
        </h1>

        {verification.status === "loading" ? (
          <p className="mt-2 text-sm text-slate-400">
            Please wait while Stripe confirms your payment.
          </p>
        ) : isPaid ? (
          <>
            <p className="mt-2 text-base font-medium text-emerald-400">
              Your payment has been confirmed by Stripe.
            </p>
            {amount && (
              <p className="mt-3 text-lg font-bold text-white">
                Amount paid: {amount}
              </p>
            )}
            {verification.customerEmail && (
              <p className="mt-1 text-sm text-slate-400">
                Receipt sent to {verification.customerEmail}
              </p>
            )}
          </>
        ) : (
          <p role="alert" className="mt-2 text-sm text-red-300">
            {verification.message}
          </p>
        )}

        <Link
          to={isPaid ? "/" : "/checkout"}
          className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-extrabold text-slate-950 transition hover:bg-emerald-400"
        >
          {isPaid ? "Continue Shopping" : "Back to Checkout"}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </main>
  );
}
