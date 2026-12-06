import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar({ cartCount = 0 }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-6 py-4">
      <Link to="/" className="text-lg font-extrabold text-emerald-400">
        MyStore
      </Link>

      <div className="flex items-center gap-4">
        <Link to="/" className="text-sm font-semibold hover:text-emerald-400">
          Home
        </Link>
        <Link
          to="/checkout"
          className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-extrabold text-slate-950 hover:bg-emerald-400"
        >
          Checkout ({cartCount})
        </Link>
      </div>
    </nav>
  );
}