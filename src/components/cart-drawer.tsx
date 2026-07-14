"use client";
import Link from "next/link";
import { useCart } from "@/lib/cart";

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, subtotal, shipping, total, totalItems } = useCart();

  return (
    <>
      <div className={`fixed inset-0 z-50 bg-[#0F231C]/40 backdrop-blur-[2px] transition-opacity ${isOpen ? "opacity-100" : "pointer-events-none opacity-0"}`} onClick={closeCart} />
      <div className={`fixed right-0 top-0 z-[60] flex h-full w-full max-w-[440px] flex-col bg-[#FDFCF8] shadow-[-20px_0_60px_rgba(0,0,0,0.25)] transition-transform duration-500 ease-[cubic-bezier(0.77,0,0.175,1)] ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex h-[72px] items-center justify-between border-b border-[#E8E0D5] px-6">
          <h2 className="font-serif text-[20px] tracking-wide text-[#12372A]">Your Hikmat Basket <span className="ml-2 text-[13px] text-[#8A9A8F]">({totalItems})</span></h2>
          <button onClick={closeCart} className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8E0D5] hover:bg-[#12372A] hover:text-white transition">
            ✕
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-10 text-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#E8EDE6] text-4xl">⚗️</div>
            <h3 className="mt-6 font-serif text-[22px] text-[#12372A]">Dawakhana is quiet</h3>
            <p className="mt-2 text-[14px] leading-6 text-[#6B7A6F]">Add a Majoon, Sharbat or Roghan to restore balance. Your hakim awaits your selection.</p>
            <Link href="/products" onClick={closeCart} className="mt-6 rounded-full bg-[#12372A] px-8 py-3 text-[12px] tracking-[0.18em] uppercase text-white">Explore Remedies</Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
              <div className="rounded-2xl bg-[#12372A] px-4 py-3 text-[12px] tracking-wide text-[#F5E6C8] flex items-center justify-between">
                <span>Free delivery unlocked</span>
                <span className="rounded-full bg-[#F5E6C8]/20 px-3 py-1 text-[10px] uppercase tracking-widest">{subtotal >= 999 ? "Free" : `Add ₹${999 - subtotal} more`}</span>
              </div>

              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex gap-4">
                  <div className="h-[84px] w-[84px] flex-shrink-0 overflow-hidden rounded-xl bg-[#EFE9DE]">
                    <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between">
                      <div>
                        <div className="text-[11px] tracking-[0.18em] uppercase text-[#8A9A8F]">{product.form} • {product.weight}</div>
                        <div className="font-serif text-[15px] leading-tight text-[#12372A]">{product.name}</div>
                        <div className="text-[11px] text-[#9AA79E]">{product.mizaj}</div>
                      </div>
                      <button onClick={() => removeItem(product.id)} className="text-[12px] text-[#9AA79E] hover:text-red-500">Remove</button>
                    </div>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center gap-2 rounded-full border border-[#E8E0D5] px-1 py-1">
                        <button onClick={() => updateQuantity(product.id, quantity - 1)} className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-[#12372A] hover:text-white transition">−</button>
                        <span className="w-6 text-center text-[13px] font-medium">{quantity}</span>
                        <button onClick={() => updateQuantity(product.id, quantity + 1)} className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-[#12372A] hover:text-white transition">+</button>
                      </div>
                      <div className="text-[14px] font-semibold text-[#12372A]">₹{product.price * quantity}</div>
                    </div>
                  </div>
                </div>
              ))}

              <div className="rounded-2xl border border-dashed border-[#C6A86F]/50 bg-[#F5F1E8] p-4">
                <div className="text-[12px] font-bold tracking-[0.15em] uppercase text-[#12372A]">Hakim Tip</div>
                <p className="mt-1 text-[13px] leading-5 text-[#6B7A6F]">Take Majoon with warm milk at night for quicker asar. Avoid cold water 30 min after Sharbat.</p>
              </div>
            </div>

            <div className="border-t border-[#E8E0D5] bg-white p-6">
              <div className="space-y-2 text-[13px]">
                <div className="flex justify-between text-[#6B7A6F]"><span>Subtotal</span><span className="text-[#12372A] font-medium">₹{subtotal}</span></div>
                <div className="flex justify-between text-[#6B7A6F]"><span>Shipping</span><span className="text-[#12372A] font-medium">{shipping === 0 ? "Free" : `₹${shipping}`}</span></div>
                <div className="flex justify-between pt-2 text-[16px] font-semibold text-[#12372A] border-t border-[#E8E0D5]"><span>Total</span><span>₹{total}</span></div>
              </div>
              <Link href="/checkout" onClick={closeCart} className="mt-5 flex w-full items-center justify-center rounded-full bg-[#12372A] py-4 text-[12px] font-bold tracking-[0.2em] uppercase text-white hover:bg-[#0F2E22] transition">
                Proceed to Shifa — ₹{total}
              </Link>
              <div className="mt-3 flex items-center justify-center gap-2 text-[11px] text-[#9AA79E]">
                <span>🔒</span> <span>Secured by Hakim • COD available</span>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}
