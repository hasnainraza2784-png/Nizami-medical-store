"use client";
import Link from "next/link";
import { Product } from "@/lib/types";
import { useCart } from "@/lib/cart";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { addItem } = useCart();

  return (
    <div className="group relative flex flex-col rounded-[20px] bg-white border border-[#EFE9DE] overflow-hidden hover:shadow-[0_20px_40px_rgba(18,55,42,0.08)] hover:border-[#12372A]/15 transition-all duration-500" style={{ animationDelay: `${index * 60}ms` }}>
      {product.bestseller && (
        <div className="absolute left-3 top-3 z-10 rounded-full bg-[#12372A] px-3 py-1 text-[10px] font-bold tracking-[0.18em] uppercase text-white">Bestseller</div>
      )}
      {product.originalPrice && !product.bestseller && (
        <div className="absolute left-3 top-3 z-10 rounded-full bg-[#C6A86F] px-3 py-1 text-[10px] font-bold tracking-[0.18em] uppercase text-white">-{(100 - (product.price / product.originalPrice) * 100).toFixed(0)}%</div>
      )}
      { !product.inStock && (
        <div className="absolute right-3 top-3 z-10 rounded-full bg-[#8B8B8B] px-3 py-1 text-[10px] font-bold tracking-[0.18em] uppercase text-white">Out of Stock</div>
      )}

      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-[#F9F5EC]">
          <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover transition-transform duration-[800ms] group-hover:scale-[1.08]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F231C]/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />
          <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
            <span className="rounded-full bg-white/90 backdrop-blur px-3 py-1.5 text-[11px] tracking-wide text-[#12372A]">View Hikmat</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white">↗</span>
          </div>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between">
          <span className="text-[11px] tracking-[0.18em] uppercase text-[#8A9A8F]">{product.collectionLabel} • {product.form}</span>
          <span className="flex items-center gap-1 text-[12px] font-medium text-[#12372A]"><span className="text-[#C6A86F]">★</span> {product.rating.toFixed(1)}</span>
        </div>

        <Link href={`/products/${product.slug}`}>
          <h3 className="mt-1 font-serif text-[17px] leading-tight text-[#12372A] line-clamp-1 group-hover:text-[#0F2E22]">{product.name}</h3>
          <div className="font-[350] text-[11px] tracking-wide text-[#9AA79E]">{product.unaniName} • {product.mizaj}</div>
        </Link>

        <p className="mt-2 line-clamp-2 text-[13px] leading-[1.5] text-[#6B7A6F]">{product.shortDescription}</p>

        <div className="mt-auto pt-4 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-[16px] font-semibold text-[#12372A]">₹{product.price}</span>
            {product.originalPrice && <span className="text-[12px] line-through text-[#9AA79E]">₹{product.originalPrice}</span>}
          </div>
          <button
            disabled={!product.inStock}
            onClick={() => addItem(product, 1)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#12372A] text-white hover:bg-[#0F2E22] disabled:bg-[#E8E0D5] disabled:text-[#9AA79E] transition"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}
