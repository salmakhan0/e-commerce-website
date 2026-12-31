
import Link from "next/link";
import { Search, ShoppingBag, Heart } from "lucide-react";
import HeaderMenu from "./HeaderMenu";

export default function Header() {
  return (
    <header className="w-full border-b border-[#f5eee5] bg-white">
      <div className="relative mx-auto flex h-20.5 max-w-[1800px] items-center justify-between px-5 sm:px-8 lg:px-[5.5%]">

        {/* Logo */}
        <Link href="/" className="shrink-0">
          <h2 className="group font-sans text-2xl font-black tracking-wider uppercase text-[#063c28] transition-colors duration-300 hover:text-[#3b9c3c]">
            Shopcar
            <span className="text-[#3b9c3c] transition-colors duration-300 group-hover:text-[#063c28]">
              t
            </span>
          </h2>
        </Link>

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

          <HeaderMenu />
        </div>
      </div>
    </header>
  );
}
