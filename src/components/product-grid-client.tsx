"use client";
import { useMemo, useState } from "react";
import { Product } from "@/lib/types";
import { ProductCard } from "./product-card";
import { collections } from "@/lib/data";

type Props = { products: Product[]; initialCollection?: string };

export function ProductGridClient({ products, initialCollection }: Props) {
  const [search, setSearch] = useState("");
  const [collection, setCollection] = useState(initialCollection || "all");
  const [form, setForm] = useState("all");
  const [stockOnly, setStockOnly] = useState(false);
  const [sort, setSort] = useState("featured");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);

  const forms = useMemo(() => Array.from(new Set(products.map(p => p.form))), [products]);

  const filtered = useMemo(() => {
    let res = [...products];
    if (search) {
      const q = search.toLowerCase();
      res = res.filter(p => `${p.name} ${p.unaniName} ${p.shortDescription} ${p.concerns.join(" ")}`.toLowerCase().includes(q));
    }
    if (collection !== "all") res = res.filter(p => p.collection === collection);
    if (form !== "all") res = res.filter(p => p.form === form);
    if (stockOnly) res = res.filter(p => p.inStock);
    res = res.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (sort) {
      case "price-asc": res.sort((a, b) => a.price - b.price); break;
      case "price-desc": res.sort((a, b) => b.price - a.price); break;
      case "rating": res.sort((a, b) => b.rating - a.rating); break;
      case "bestseller": res = res.sort((a, b) => Number(b.bestseller) - Number(a.bestseller)); break;
      default: res.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return res;
  }, [products, search, collection, form, stockOnly, sort, priceRange]);

  return (
    <div className="mx-auto max-w-[1440px] px-6 md:px-8">
      <div className="grid grid-cols-12 gap-8">
        {/* Sidebar filters */}
        <aside className="col-span-12 md:col-span-3">
          <div className="sticky top-[90px] space-y-8 border border-[#EFE9DE] rounded-[20px] bg-white p-6">
            <div>
              <h4 className="text-[12px] tracking-[0.2em] uppercase font-bold text-[#12372A]">Search Hikmat</h4>
              <div className="mt-3 flex items-center gap-2 rounded-full border border-[#E8E0D5] bg-[#FDFCF8] px-4 py-2.5">
                <span className="text-[#9AA79E]">⌕</span>
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Majoon, Zukaam, Mizaj..." className="w-full bg-transparent text-[13px] focus:outline-none placeholder:text-[#9AA79E]" />
              </div>
            </div>

            <div>
              <h4 className="text-[12px] tracking-[0.2em] uppercase font-bold text-[#12372A]">Collections</h4>
              <div className="mt-3 flex flex-col gap-2">
                <button onClick={() => setCollection("all")} className={`text-left text-[13px] px-3 py-2 rounded-full transition ${collection === "all" ? "bg-[#12372A] text-white" : "hover:bg-[#F5F1E8] text-[#6B7A6F]"}`}>All • {products.length}</button>
                {collections.map(c => (
                  <button key={c.slug} onClick={() => setCollection(c.slug)} className={`text-left text-[13px] px-3 py-2 rounded-full transition flex justify-between ${collection === c.slug ? "bg-[#12372A] text-white" : "hover:bg-[#F5F1E8] text-[#6B7A6F]"}`}>
                    <span>{c.name}</span><span className="opacity-60">{products.filter(p => p.collection === c.slug).length}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-[12px] tracking-[0.2em] uppercase font-bold text-[#12372A]">Form (Qiwam)</h4>
              <div className="mt-3 flex flex-wrap gap-2">
                <button onClick={() => setForm("all")} className={`rounded-full px-3 py-1.5 text-[11px] uppercase tracking-widest border ${form === "all" ? "bg-[#12372A] text-white border-[#12372A]" : "border-[#E8E0D5] text-[#6B7A6F]"}`}>All</button>
                {forms.map(f => (
                  <button key={f} onClick={() => setForm(f)} className={`rounded-full px-3 py-1.5 text-[11px] uppercase tracking-widest border ${form === f ? "bg-[#12372A] text-white border-[#12372A]" : "border-[#E8E0D5] text-[#6B7A6F]"}`}>{f}</button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-[12px] tracking-[0.2em] uppercase font-bold text-[#12372A]">Availability</h4>
              <label className="flex items-center gap-2 text-[13px] text-[#6B7A6F] cursor-pointer">
                <input type="checkbox" checked={stockOnly} onChange={e => setStockOnly(e.target.checked)} className="rounded" /> In Stock Only (excluding made-to-order Kushtas)
              </label>
            </div>

            <div>
              <div className="flex justify-between items-center">
                <h4 className="text-[12px] tracking-[0.2em] uppercase font-bold text-[#12372A]">Price</h4>
                <span className="text-[11px] text-[#9AA79E]">₹{priceRange[0]} – ₹{priceRange[1]}</span>
              </div>
              <input type="range" min={0} max={2000} step={50} value={priceRange[1]} onChange={e => setPriceRange([priceRange[0], Number(e.target.value)])} className="mt-3 w-full accent-[#12372A]" />
            </div>
          </div>
        </aside>

        {/* Grid */}
        <div className="col-span-12 md:col-span-9">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div className="text-[13px] text-[#6B7A6F]">
              Showing <span className="font-semibold text-[#12372A]">{filtered.length}</span> of {products.length} remedies • Mizaj curated by Hakim
            </div>
            <select value={sort} onChange={e => setSort(e.target.value)} className="rounded-full border border-[#E8E0D5] bg-white px-4 py-2 text-[12px] uppercase tracking-widest text-[#12372A]">
              <option value="featured">Featured Hikmat</option>
              <option value="bestseller">Bestsellers First</option>
              <option value="rating">Highest Rated</option>
              <option value="price-asc">Price Low → High</option>
              <option value="price-desc">Price High → Low</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-[20px] border border-dashed border-[#E8E0D5] p-16 text-center bg-white">
              <div className="text-5xl">🌿</div>
              <h3 className="mt-4 font-serif text-[20px] text-[#12372A]">No remedy matches your filter</h3>
              <p className="mt-2 text-[14px] text-[#6B7A6F]">Try relaxing Mizaj or price filters, or search with Urdu name like Ushba or Suranjan.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
