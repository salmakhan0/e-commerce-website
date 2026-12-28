import Link from "next/link";
import React from "react";

export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4" aria-label="Main navigation">
        <Link href="/" className="text-xl font-bold text-gray-900">
          Shop
        </Link>

        <div className="flex items-center gap-6">
          <a href="/products" className="text-sm font-medium text-gray-700 hover:text-gray-900">
            Products
          </a>
          <a href="/cart" className="text-sm font-medium text-gray-700 hover:text-gray-900">
            Cart
          </a>
        </div>
      </nav>
    </header>
  );
}
