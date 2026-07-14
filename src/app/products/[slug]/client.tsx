"use client";
import { useState } from "react";
import Link from "next/link";
import { Product, Review } from "@/lib/types";
import { useCart } from "@/lib/cart";
import { ProductCard } from "@/components/product-card";
import { storeContact, getWhatsAppLink } from "@/lib/contact";

export default function ProductDetailClient({ product, reviews, related }: { product: Product; reviews: Review[]; related: Product[] }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [tab, setTab] = useState<"details" | "ingredients" | "usage" | "reviews">("details");

  return (
    <div className="bg-[#FDFCF8]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-8 py-8">
        <div className="flex items-center gap-2 text-[11px] tracking-[0.15em] uppercase text-[#8A9A8F]">
          <Link href="/" className="hover:text-[#12372A]">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-[#12372A]">Shop</Link>
          <span>/</span>
          <Link href={`/products?collection=${product.collection}`} className="hover:text-[#12372A]">{product.collectionLabel}</Link>
          <span>/</span>
          <span className="text-[#12372A]">{product.name}</span>
        </div>

        <div className="mt-8 grid grid-cols-12 gap-10">
          {/* Gallery */}
          <div className="col-span-12 lg:col-span-7">
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-12 md:col-span-2 order-2 md:order-1 flex md:flex-col gap-3 overflow-x-auto md:overflow-visible no-scrollbar">
                {product.images.map((img, i) => (
                  <button key={i} onClick={() => setActiveImg(i)} className={`h-[84px] w-[84px] flex-shrink-0 overflow-hidden rounded-2xl border-2 ${activeImg === i ? "border-[#12372A]" : "border-transparent"} bg-[#EFE9DE]`}>
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
                <div className="h-[84px] w-[84px] flex-shrink-0 rounded-2xl border border-dashed border-[#C6A86F] flex flex-col items-center justify-center text-[10px] text-[#6B7A6F]">
                  <span className="text-lg">📜</span> Bayaz Ref
                </div>
              </div>
              <div className="col-span-12 md:col-span-10 order-1 md:order-2 relative aspect-[4/3] overflow-hidden rounded-[28px] bg-[#F5F1E8]">
                <img src={product.images[activeImg]} alt={product.name} className="h-full w-full object-cover" />
                <div className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-[11px] tracking-wide text-[#12372A] shadow">{product.form} • {product.weight}</div>
                <div className="absolute bottom-4 right-4 rounded-full bg-[#12372A] px-4 py-2 text-[11px] tracking-[0.2em] uppercase text-white">{product.inStock ? `${product.stockCount} in Dawakhana` : "Made to Order"}</div>
              </div>
            </div>

            {/* Tabs */}
            <div className="mt-12">
              <div className="flex gap-2 border-b border-[#E8E0D5] pb-1 overflow-x-auto no-scrollbar">
                {[
                  { id: "details", label: "Tafseel (Details)" },
                  { id: "ingredients", label: "Ajza (Ingredients)" },
                  { id: "usage", label: "Tarkeeb-e-Istemal" },
                  { id: "reviews", label: `Reviews (${reviews.length || product.reviewCount})` },
                ].map((t: any) => (
                  <button key={t.id} onClick={() => setTab(t.id)} className={`whitespace-nowrap rounded-full px-5 py-2.5 text-[12px] tracking-[0.15em] uppercase font-medium transition ${tab === t.id ? "bg-[#12372A] text-white" : "text-[#6B7A6F] hover:bg-white"}`}>{t.label}</button>
                ))}
              </div>

              <div className="mt-8">
                {tab === "details" && (
                  <div className="space-y-6">
                    <p className="text-[15px] leading-7 text-[#3A4A42]">{product.description}</p>
                    <div>
                      <h4 className="font-serif text-[18px] text-[#12372A]">Fawaid (Benefits)</h4>
                      <ul className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
                        {product.benefits.map((b, i) => (
                          <li key={i} className="flex gap-2 text-[13px] text-[#5A6D62]"><span className="text-[#C6A86F]">✦</span> {b}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-2xl bg-white border border-[#EFE9DE] p-5 grid grid-cols-2 gap-4">
                      <div><div className="text-[11px] uppercase tracking-widest text-[#8A9A8F]">Mizaj (Temperament)</div><div className="mt-1 font-serif text-[15px] text-[#12372A]">{product.mizaj}</div></div>
                      <div><div className="text-[11px] uppercase tracking-widest text-[#8A9A8F]">Nuskha From</div><div className="mt-1 text-[13px] text-[#5A6D62]">Bayaz-e-Kabir, Vol {product.id} • Verified by Hakim</div></div>
                    </div>
                  </div>
                )}
                {tab === "ingredients" && (
                  <div className="space-y-4">
                    {product.ingredients.map((ing, i) => (
                      <div key={i} className="flex gap-4 rounded-2xl border border-[#EFE9DE] bg-white p-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F5F1E8] font-serif text-[#12372A]">{ing.arabic.charAt(0)}</div>
                        <div className="flex-1">
                          <div className="flex justify-between">
                            <div className="font-medium text-[14px] text-[#12372A]">{ing.name}</div>
                            <div className="text-[12px] text-[#9AA79E]">{ing.arabic}</div>
                          </div>
                          <div className="mt-1 text-[13px] text-[#6B7A6F]">{ing.purpose}</div>
                        </div>
                      </div>
                    ))}
                    <div className="rounded-2xl bg-[#12372A] p-5 text-[#F5E6C8]">
                      <div className="text-[11px] tracking-[0.2em] uppercase">Khalis ki Guarantee</div>
                      <p className="mt-2 text-[13px] leading-6 text-[#C9C2B2]">No added starch, preservatives, or synthetic fragrances. Qiwam achieved only with natural Qand and Shehed (honey) from Uttarakhand. Tested for heavy metals & aflatoxins.</p>
                    </div>
                  </div>
                )}
                {tab === "usage" && (
                  <div className="space-y-6">
                    <div className="rounded-2xl bg-white border border-[#EFE9DE] p-6">
                      <h4 className="text-[12px] tracking-[0.2em] uppercase font-bold text-[#12372A]">Miqdar-e-Khurak (Dosage)</h4>
                      <p className="mt-3 text-[14px] leading-6 text-[#3A4A42]">{product.dosage}</p>
                      <div className="mt-4 flex gap-2">
                        <span className="rounded-full bg-[#E8EDE6] px-3 py-1 text-[11px] uppercase text-[#12372A]">Take with: {product.form === "Majoon" || product.form === "Khamira" ? "Warm Milk" : product.form === "Arq" ? "Equal Water" : "Luke Water"}</span>
                      </div>
                    </div>
                    <div className="rounded-2xl border border-dashed border-[#C6A86F]/50 bg-[#F5F1E8] p-6">
                      <div className="text-[12px] font-bold tracking-[0.15em] uppercase text-[#12372A]">Parhez (Precautions)</div>
                      <ul className="mt-3 list-disc pl-5 text-[13px] leading-6 text-[#6B7A6F]">
                        <li>Avoid cold water, curd and sour foods during course if mizaj is Sard.</li>
                        <li>Not for pregnant women unless prescribed by Hakim – consult before use.</li>
                        <li>Store below 25°C, away from direct sunlight. Natural crystallization is normal.</li>
                      </ul>
                    </div>
                  </div>
                )}
                {tab === "reviews" && (
                  <div className="space-y-5">
                    {reviews.map(r => (
                      <div key={r.id} className="rounded-2xl border border-[#EFE9DE] bg-white p-6">
                        <div className="flex justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#12372A] text-white text-[12px]">{r.author.split(" ").map(n => n[0]).slice(0, 2).join("")}</div>
                            <div><div className="text-[13px] font-medium text-[#12372A]">{r.author}</div><div className="text-[11px] text-[#8A9A8F]">{r.location} • Mizaj: {r.mizaj || "Muhayi"}</div></div>
                          </div>
                          <div className="text-[#C6A86F] text-[12px]">{"★".repeat(r.rating)}</div>
                        </div>
                        <h5 className="mt-4 font-serif text-[16px] text-[#12372A]">{r.title}</h5>
                        <p className="mt-2 text-[13px] leading-6 text-[#5A6D62]">{r.content}</p>
                        <div className="mt-3 flex gap-3 text-[11px] text-[#8A9A8F]"><span>{r.date}</span><span>•</span><span>{r.helpful} found helpful</span><span>•</span><span>✓ Verified Kharidar</span></div>
                      </div>
                    ))}
                    <div className="rounded-2xl bg-[#F5F1E8] p-6 text-center">
                      <p className="text-[13px] text-[#6B7A6F]">All reviews from verified buyers who completed full course. We never delete negative reviews – Shifa is in Allah&apos;s hands.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="col-span-12 lg:col-span-5">
            <div className="sticky top-[96px] space-y-6">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#E8EDE6] px-3 py-1 text-[11px] tracking-[0.15em] uppercase text-[#12372A]">{product.collectionLabel}</span>
                  {product.bestseller && <span className="rounded-full bg-[#12372A] px-3 py-1 text-[11px] tracking-[0.15em] uppercase text-white">Hakim&apos;s Choice</span>}
                </div>
                <h1 className="mt-4 font-serif text-[36px] leading-[0.95] text-[#12372A]">{product.name}</h1>
                <div className="mt-2 font-serif text-[16px] italic text-[#9AA79E]">{product.unaniName} • {product.weight}</div>
                <div className="mt-3 flex items-center gap-3">
                  <div className="flex items-center gap-1 text-[13px]"><span className="text-[#C6A86F]">★★★★★</span> <span className="font-medium text-[#12372A]">{product.rating}</span> <span className="text-[#8A9A8F]">({product.reviewCount} reviews)</span></div>
                  <span className="h-3 w-[1px] bg-[#E8E0D5]" />
                  <span className="text-[12px] text-[#2E7A5A]">✓ {product.inStock ? "In Stock" : "On Demand"}</span>
                </div>
              </div>

              <div className="rounded-[24px] border border-[#EFE9DE] bg-white p-6">
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-[32px] text-[#12372A]">₹{product.price}</span>
                  {product.originalPrice && <><span className="text-[14px] line-through text-[#9AA79E]">₹{product.originalPrice}</span><span className="rounded-full bg-[#F5E6C8] px-2.5 py-1 text-[11px] font-bold text-[#8A5A2A]">Save ₹{product.originalPrice - product.price}</span></>}
                </div>
                <div className="mt-2 text-[12px] text-[#6B7A6F]">MRP inclusive of all taxes • No hidden charges • COD extra ₹40</div>

                <div className="mt-6">
                  <div className="text-[11px] tracking-[0.2em] uppercase text-[#8A9A8F]">Taste Profile (Zaiqa)</div>
                  <div className="mt-2 flex gap-2">
                    <span className="rounded-full border border-[#E8E0D5] px-3 py-1 text-[11px] text-[#6B7A6F]">{product.mizaj}</span>
                    <span className="rounded-full border border-[#E8E0D5] px-3 py-1 text-[11px] text-[#6B7A6F]">{product.form === "Sharbat" ? "Sweet & Cooling" : "Warm & Aromatic"}</span>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <div className="flex items-center gap-2 rounded-full border border-[#E8E0D5] px-2 py-1.5">
                    <button onClick={() => setQty(Math.max(1, qty-1))} className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-[#12372A] hover:text-white">−</button>
                    <span className="w-8 text-center text-[14px] font-medium">{qty}</span>
                    <button onClick={() => setQty(qty+1)} className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-[#12372A] hover:text-white">+</button>
                  </div>
                  <div className="text-[12px] leading-tight text-[#6B7A6F]"><div>Weight: {product.weight}</div><div className="text-[#8A9A8F]">Free shipping over ₹999</div></div>
                </div>

                <button disabled={!product.inStock} onClick={() => { addItem(product, qty); }} className="mt-6 w-full rounded-full bg-[#12372A] py-4 text-[12px] font-bold tracking-[0.2em] uppercase text-white hover:bg-[#0F2E22] disabled:bg-[#E8E0D5] disabled:text-[#9AA79E] transition">
                  {product.inStock ? `Add to Basket — ₹${product.price * qty}` : "Currently Unavailable"}
                </button>

                <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl bg-[#F9F5EC] py-2"><div className="text-[14px]">🚚</div><div className="text-[10px] uppercase tracking-wide text-[#6B7A6F]">24-48h Dispatch</div></div>
                  <div className="rounded-xl bg-[#F9F5EC] py-2"><div className="text-[14px]">🔬</div><div className="text-[10px] uppercase tracking-wide text-[#6B7A6F]">Lab Tested</div></div>
                  <div className="rounded-xl bg-[#F9F5EC] py-2"><div className="text-[14px]">🕌</div><div className="text-[10px] uppercase tracking-wide text-[#6B7A6F]">Halal Certified</div></div>
                </div>
              </div>

              <div className="rounded-[20px] bg-[#12372A] p-6 text-[#F5E6C8]">
                <div className="flex gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5E6C8]/10 text-lg">🎙️</div>
                  <div>
                    <div className="text-[12px] tracking-[0.18em] uppercase font-bold">Ask {storeContact.hakimName} (Free)</div>
                    <p className="mt-1 text-[13px] leading-5 text-[#C9C2B2]">Confused about Mizaj? Share your symptoms on WhatsApp {storeContact.phoneDisplay} and Hakim will suggest correct adjuvant (Arq) and parhez.</p>
                    <a href={getWhatsAppLink(`Salam Hakim sahab, I need help for ${product.name} - ${product.mizaj}. My query:`)} target="_blank" className="mt-3 inline-flex rounded-full bg-[#F5E6C8] px-4 py-2 text-[11px] font-bold uppercase tracking-widest text-[#12372A]">WhatsApp Hakim →</a>
                  </div>
                </div>
              </div>

              <div className="rounded-[20px] border border-[#EFE9DE] bg-white p-5">
                <div className="text-[11px] tracking-[0.2em] uppercase font-bold text-[#12372A]">Why Nizami?</div>
                <ul className="mt-3 space-y-2 text-[12px] leading-5 text-[#6B7A6F]">
                  <li>• Copper deg distilled Arq – not stainless steel</li>
                  <li>• 10-year reposited wood mortar (Kharal) – no metal heat</li>
                  <li>• Qand from Dhampur mills, Shehed from Jim Corbett beekeepers</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Related */}
        <div className="mt-20 border-t border-[#E8E0D5] pt-12">
          <h3 className="font-serif text-[28px] text-[#12372A]">Hukama also prescribed</h3>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
