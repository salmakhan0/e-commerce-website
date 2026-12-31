"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/", active: true },
  { name: "Shop", href: "/shop", active: false },
  { name: "Blog", href: "/blog", active: false },
  { name: "Hot Deal", href: "/hot-deal", active: false },
];

export default function HeaderMenu() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav
        aria-label="Main navigation"
        className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-8 lg:flex xl:gap-10"
      >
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

      <button
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen((open) => !open)}
        className="text-[#444444] transition hover:text-[#5b9b68] lg:hidden"
      >
        {menuOpen ? <X size={27} /> : <Menu size={27} />}
      </button>

      <div
        id="mobile-navigation"
        className={`absolute left-1/2 top-full z-50 w-screen -translate-x-1/2 overflow-hidden border-t border-gray-100 bg-white transition-all duration-300 ease-in-out lg:hidden ${
          menuOpen ? "max-h-100 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col px-5 py-3 sm:px-8">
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

          <Link
            href="/login"
            onClick={() => setMenuOpen(false)}
            className="py-3 text-[16px] font-medium text-[#444444] hover:text-[#5b9b68]"
          >
            Login
          </Link>
        </nav>
      </div>
    </>
  );
}