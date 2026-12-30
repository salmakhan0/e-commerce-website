
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
} from "lucide-react";

const navLinks = [
  { name: "Home", href: "/", active: true },
  { name: "Shop", href: "/shop", active: false },
  { name: "Blog", href: "/blog", active: false },
  { name: "Hot Deal", href: "/hot-deal", active: false },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full border-b border-[#f5eee5] bg-white">
      <div className="mx-auto flex h-20.5 max-w-[1800px] items-center justify-between px-5 sm:px-8 lg:px-[5.5%]">

        {/* Logo */}
        <Link href="/" className="shrink-0">
          <h2 className="group font-sans text-2xl font-black tracking-wider uppercase text-[#063c28] transition-colors duration-300 hover:text-[#3b9c3c]">
            Shopcar
            <span className="text-[#3b9c3c] transition-colors duration-300 group-hover:text-[#063c28]">
              t
            </span>
          </h2>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex xl:gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`relative py-2 text-[18px] font-medium transition-colors ${
                link.active
                  ? "text-[#5b9b68]"
                  : "text-[#444444] hover:text-[#5b9b68]"
              }`}
            >
              {link.name}

              {link.active && (
                <span className="absolute bottom-0 left-0 h-0.5 w-full bg-[#5b9b68]" />
              )}
            </Link>
          ))}
        </nav>

        {/* Right Icons */}
        <div className="flex items-center gap-4 sm:gap-5">

          {/* Search */}
          <button
            type="button"
            aria-label="Search"
            className="text-[#444444] transition hover:text-[#5b9b68]"
          >
            <Search size={25} strokeWidth={1.8} />
          </button>

          {/* Cart */}
          <Link
            href="/cart"
            aria-label="Shopping cart"
            className="relative text-[#444444] transition hover:text-[#5b9b68]"
          >
            <ShoppingBag size={26} strokeWidth={1.8} />

            <span className="absolute -right-2 -top-2 flex h-4.75 w-4.75 items-center justify-center rounded-full bg-[#064e3b] text-[11px] text-white">
              0
            </span>
          </Link>

          {/* Wishlist */}
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative text-[#444444] transition hover:text-[#5b9b68]"
          >
            <Heart size={27} strokeWidth={1.8} />

            <span className="absolute -right-2 -top-2 flex h-4.75 w-4.75 items-center justify-center rounded-full bg-[#064e3b] text-[11px] text-white">
              0
            </span>
          </Link>

          {/* Login */}
          <Link
            href="/login"
            className="hidden text-[17px] font-medium text-[#444444] transition hover:text-[#5b9b68] sm:block"
          >
            Login
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-[#444444] transition hover:text-[#5b9b68] lg:hidden"
          >
            {menuOpen ? <X size={27} /> : <Menu size={27} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out lg:hidden ${
          menuOpen
            ? "max-h-100 border-t border-gray-100 opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col px-5 py-3 sm:px-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`border-b border-gray-100 py-3 text-[16px] font-medium transition-colors ${
                link.active
                  ? "text-[#5b9b68]"
                  : "text-[#444444] hover:text-[#5b9b68]"
              }`}
            >
              {link.name}
            </Link>
          ))}

          {/* Mobile Login */}
          <Link
            href="/login"
            onClick={() => setMenuOpen(false)}
            className="py-3 text-[16px] font-medium text-[#444444] hover:text-[#5b9b68]"
          >
            Login
          </Link>
        </nav>
      </div>
    </header>
  );
}
