"use client";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart";

export function Header() {
  const { totalItems, toggleCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E8E0D5] bg-[#FDFCF8]/80 backdrop-blur-xl">
      <div className="hidden md:flex h-9 items-center justify-center bg-[#12372A] text-[11px] tracking-[0.18em] text-[#F5E6C8] uppercase">
        <span className="mx-3">Authentic Unani Formulations Since 1947 • Certified GMP • Hakim Verified</span>
        <span className="mx-2 opacity-40">•</span>
        <span className="mx-3">Free Delivery Over ₹999 • COD Available</span>
      </div>

      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 md:px-8">
        <div className="flex items-center gap-10">
          <Link href="/" className="group flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#12372A] text-[#F5E6C8] font-serif text-[18px] font-bold tracking-widest">ن</div>
            <div className="leading-none">
              <div className="font-serif text-[19px] font-[700] tracking-[0.02em] text-[#10281F]">NIZAMI</div>
              <div className="text-[10px] tracking-[0.32em] text-[#6B7A6F] uppercase -mt-1">Unani Medical Store</div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-8 text-[13px] tracking-[0.12em] uppercase font-medium text-[#2E4036]">
            <Link href="/products" className="hover:text-[#12372A] transition">Shop</Link>
            <Link href="/#collections" className="hover:text-[#12372A] transition">Collections</Link>
            <Link href="/#heritage" className="hover:text-[#12372A] transition">Our Heritage</Link>
            <Link href="/products?concern=Digestive" className="hover:text-[#12372A] transition">Remedies</Link>
          </nav>
        </div>

        <div className="flex items-center gap-2 md:gap-5">
          <div className="hidden md:flex items-center gap-3 rounded-full border border-[#E8E0D5] bg-white px-4 py-2.5">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9AA79E" strokeWidth="1.6"><circle cx="11" cy="11" r="6"/><path d="M21 21l-4.3-4.3"/></svg>
            <input placeholder="Search Majoon, Sharbat..." className="w-[180px] bg-transparent text-[13px] placeholder:text-[#9AA79E] focus:outline-none text-[#12372A]" />
          </div>

          <button onClick={toggleCart} className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#E8E0D5] bg-white hover:bg-[#12372A] hover:text-white hover:border-[#12372A] transition group">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[#12372A] group-hover:text-white transition">
              <path d="M6 6h15l-1.5 9h-13z" /><path d="M6 6L5 2H2"/><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/>
            </svg>
            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C6A86F] px-1 text-[11px] font-bold text-white">{totalItems}</span>
            )}
          </button>

          <button onClick={() => setMenuOpen(!menuOpen)} className="flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[#E8E0D5] bg-white">
            <div className="space-y-1.5">
              <div className="h-0.5 w-4 bg-[#12372A]"></div>
              <div className="h-0.5 w-4 bg-[#12372A]"></div>
            </div>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden border-t border-[#E8E0D5] bg-[#FDFCF8] px-6 py-6 flex flex-col gap-5 text-[13px] tracking-[0.15em] uppercase">
          <Link href="/products" onClick={() => setMenuOpen(false)}>Shop All</Link>
          <Link href="/#collections" onClick={() => setMenuOpen(false)}>Collections</Link>
          <Link href="/#heritage" onClick={() => setMenuOpen(false)}>Our Heritage</Link>
          <Link href="/products" onClick={() => setMenuOpen(false)}>Remedies by Mizaj</Link>
        </div>
      )}
    </header>
  );
}
