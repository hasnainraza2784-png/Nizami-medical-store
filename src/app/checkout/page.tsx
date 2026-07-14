"use client";
import { useCart } from "@/lib/cart";
import { useState } from "react";
import Link from "next/link";
import { storeContact, getTelLink } from "@/lib/contact";

export default function CheckoutPage() {
  const { items, subtotal, shipping, total, clearCart } = useCart();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "Delhi",
    pincode: "",
    mizaj: "Not Sure",
    notes: "",
    payment: "cod",
  });

  if (orderPlaced) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-6 py-20 bg-[#FDFCF8]">
        <div className="max-w-[520px] w-full text-center rounded-[32px] bg-white border border-[#EFE9DE] p-10 shadow-[0_20px_60px_rgba(18,55,42,0.08)]">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#12372A] text-3xl">✓</div>
          <h1 className="mt-6 font-serif text-[32px] leading-tight text-[#12372A]">Shifa ki Dua ke saath – Order Confirmed</h1>
          <p className="mt-3 text-[14px] leading-6 text-[#6B7A6F]">Your remedies will be prepared fresh from kharal and dispatched within 24 hours. {storeContact.hakimName} will call you before dispatch to confirm dosage as per your Mizaj.</p>
          <div className="mt-6 rounded-2xl bg-[#F5F1E8] p-4 text-left">
            <div className="text-[11px] uppercase tracking-[0.2em] text-[#8A9A8F]">Order Summary</div>
            <div className="mt-2 text-[13px] text-[#12372A]">Order #NIZ-{Math.floor(Math.random() * 90000 + 10000)} • {items.length} items • ₹{total}</div>
            <div className="mt-1 text-[12px] text-[#6B7A6F]">{form.address}, {form.city} – {form.pincode}</div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <Link href="/products" className="rounded-full border border-[#12372A] py-3 text-[12px] tracking-[0.18em] uppercase font-bold text-[#12372A]">Continue Shopping</Link>
            <a href="#" className="rounded-full bg-[#12372A] py-3 text-[12px] tracking-[0.18em] uppercase font-bold text-white">Track Order</a>
          </div>
          <div className="mt-6 text-[11px] text-[#9AA79E]">A confirmation has been sent to {form.phone} via WhatsApp • Shifa Min Janibillah</div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-6">
        <div className="text-5xl">⚗️</div>
        <h2 className="mt-4 font-serif text-[24px] text-[#12372A]">Your basket is empty</h2>
        <Link href="/products" className="mt-4 rounded-full bg-[#12372A] px-8 py-3 text-white text-[12px] uppercase tracking-widest">Explore Remedies</Link>
      </div>
    );
  }

  return (
    <div className="bg-[#F9F5EC] min-h-screen">
      <div className="mx-auto max-w-[1440px] px-6 md:px-8 py-10 grid grid-cols-12 gap-8">
        {/* Left */}
        <div className="col-span-12 lg:col-span-7">
          <Link href="/products" className="text-[11px] tracking-[0.2em] uppercase text-[#8A9A8F] hover:text-[#12372A]">← Back to Dawakhana</Link>
          <h1 className="mt-6 font-serif text-[36px] leading-[0.9] text-[#12372A]">Secure <span className="italic">Shifa</span> Checkout</h1>

          <div className="mt-8 flex gap-2">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`flex h-8 w-8 items-center justify-center rounded-full text-[12px] font-bold ${step >= s ? "bg-[#12372A] text-white" : "bg-white border border-[#E8E0D5] text-[#8A9A8F]"}`}>{s}</div>
                <div className={`text-[11px] tracking-[0.18em] uppercase ${step >= s ? "text-[#12372A] font-bold" : "text-[#8A9A8F]"}`}>{s === 1 ? "Tafseel" : s === 2 ? "Paigam" : "Adaigi"}</div>
                {s < 3 && <div className="mx-2 h-[1px] w-12 bg-[#E8E0D5]" />}
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-[24px] bg-white border border-[#EFE9DE] p-6 md:p-8">
            {step === 1 && (
              <div className="space-y-5">
                <h3 className="font-serif text-[20px] text-[#12372A]">Personal & Mizaj Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] uppercase tracking-[0.15em] text-[#8A9A8F]">Full Name (As per Parhez guidance)</label>
                    <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Mohd. Furqan" className="mt-2 w-full rounded-full border border-[#E8E0D5] bg-[#FDFCF8] px-5 py-3 text-[13px] focus:outline-none focus:border-[#12372A]" />
                  </div>
                  <div>
                    <label className="text-[11px] uppercase tracking-[0.15em] text-[#8A9A8F]">Phone (WhatsApp for Hakim call)</label>
                    <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+91 98..." className="mt-2 w-full rounded-full border border-[#E8E0D5] bg-[#FDFCF8] px-5 py-3 text-[13px] focus:outline-none focus:border-[#12372A]" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-[11px] uppercase tracking-[0.15em] text-[#8A9A8F]">Email for Bayaz receipt</label>
                    <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" className="mt-2 w-full rounded-full border border-[#E8E0D5] bg-[#FDFCF8] px-5 py-3 text-[13px] focus:outline-none focus:border-[#12372A]" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-[11px] uppercase tracking-[0.15em] text-[#8A9A8F]">Your Dominant Mizaj (if known)</label>
                    <select value={form.mizaj} onChange={e => setForm({ ...form, mizaj: e.target.value })} className="mt-2 w-full rounded-full border border-[#E8E0D5] bg-[#FDFCF8] px-5 py-3 text-[13px] focus:outline-none">
                      <option>Not Sure – Hakim will assess</option>
                      <option>Damvi (Hot & Moist)</option>
                      <option>Safravi (Hot & Dry)</option>
                      <option>Balghami (Cold & Moist)</option>
                      <option>Saudavi (Cold & Dry)</option>
                    </select>
                  </div>
                </div>
                <button onClick={() => setStep(2)} disabled={!form.name || !form.phone} className="mt-2 w-full rounded-full bg-[#12372A] py-4 text-[12px] font-bold tracking-[0.2em] uppercase text-white disabled:bg-[#E8E0D5] disabled:text-[#8A9A8F]">Continue to Address →</button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <h3 className="font-serif text-[20px] text-[#12372A]">Delivery (Paigam) Address</h3>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.15em] text-[#8A9A8F]">Full Address (Gali, Mohalla, Landmark)</label>
                  <textarea value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} rows={3} placeholder="House No., Ballimaran, Near Chashma..." className="mt-2 w-full rounded-2xl border border-[#E8E0D5] bg-[#FDFCF8] px-5 py-3 text-[13px] focus:outline-none focus:border-[#12372A]" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] uppercase tracking-[0.15em] text-[#8A9A8F]">City</label>
                    <input value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} className="mt-2 w-full rounded-full border border-[#E8E0D5] bg-[#FDFCF8] px-5 py-3 text-[13px] focus:outline-none" />
                  </div>
                  <div>
                    <label className="text-[11px] uppercase tracking-[0.15em] text-[#8A9A8F]">Pincode</label>
                    <input value={form.pincode} onChange={e => setForm({ ...form, pincode: e.target.value })} placeholder="110006" className="mt-2 w-full rounded-full border border-[#E8E0D5] bg-[#FDFCF8] px-5 py-3 text-[13px] focus:outline-none" />
                  </div>
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.15em] text-[#8A9A8F]">Notes to Hakim (Symptoms, existing allopathy medicines, age etc.)</label>
                  <textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} rows={3} placeholder="Age 42, BP medicine, cold hands etc." className="mt-2 w-full rounded-2xl border border-[#E8E0D5] bg-[#FDFCF8] px-5 py-3 text-[13px] focus:outline-none" />
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="rounded-full border border-[#E8E0D5] px-8 py-3 text-[12px] uppercase tracking-widest">Back</button>
                  <button onClick={() => setStep(3)} disabled={!form.address || !form.pincode} className="flex-1 rounded-full bg-[#12372A] py-3 text-[12px] font-bold tracking-[0.2em] uppercase text-white disabled:bg-[#E8E0D5] disabled:text-[#8A9A8F]">Continue to Payment →</button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5">
                <h3 className="font-serif text-[20px] text-[#12372A]">Payment (Adaigi)</h3>
                <div className="grid gap-3">
                  {[
                    { id: "cod", label: "Cash on Delivery (COD)", desc: "Pay to courier + ₹40 COD charges. Hakim receipt included.", icon: "💵" },
                    { id: "upi", label: "UPI / Card / NetBanking", desc: "Instant confirmation, free delivery. Secure via Razorpay.", icon: "📱" },
                    { id: "whatsapp", label: "Confirm on WhatsApp & Pay Later", desc: "Hakim will confirm mizaj first, then share payment link.", icon: "💬" },
                  ].map(o => (
                    <label key={o.id} className={`flex gap-4 rounded-2xl border p-4 cursor-pointer ${form.payment === o.id ? "border-[#12372A] bg-[#F9F5EC]" : "border-[#E8E0D5] bg-[#FDFCF8]"}`}>
                      <input type="radio" name="payment" checked={form.payment === o.id} onChange={() => setForm({ ...form, payment: o.id })} className="mt-1" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2"><span>{o.icon}</span><span className="text-[13px] font-semibold text-[#12372A]">{o.label}</span></div>
                        <div className="mt-1 text-[12px] text-[#6B7A6F]">{o.desc}</div>
                      </div>
                    </label>
                  ))}
                </div>

                <div className="rounded-2xl bg-[#12372A] p-4 flex gap-3">
                  <div className="text-[#F5E6C8] text-sm">🛡️</div>
                  <div className="text-[12px] leading-5 text-[#C9C2B2]"><b className="text-[#F5E6C8]">Hakimi Guarantee:</b> If mizaj mismatch, return within 15 days sealed. No questions – only dua for Shifa.</div>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep(2)} className="rounded-full border border-[#E8E0D5] px-8 py-3 text-[12px] uppercase tracking-widest">Back</button>
                  <button onClick={() => { setOrderPlaced(true); clearCart(); }} className="flex-1 rounded-full bg-[#12372A] py-4 text-[12px] font-bold tracking-[0.2em] uppercase text-white">Place Order — ₹{total + (form.payment === "cod" ? storeContact.codExtra : 0)}</button>
                </div>
                <div className="text-center text-[11px] text-[#8A9A8F]">By placing order you agree to traditional Unani dosage guidance. Not a substitute for emergency care.</div>
              </div>
            )}
          </div>
        </div>

        {/* Order Summary */}
        <div className="col-span-12 lg:col-span-5">
          <div className="sticky top-[96px] rounded-[24px] bg-white border border-[#EFE9DE] p-6">
            <h3 className="font-serif text-[20px] text-[#12372A]">Your Kharal Order</h3>
            <div className="mt-6 space-y-4 max-h-[360px] overflow-y-auto pr-1">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex gap-3">
                  <img src={product.images[0]} alt={product.name} className="h-16 w-16 rounded-xl object-cover bg-[#F5F1E8]" />
                  <div className="flex-1">
                    <div className="text-[13px] font-medium text-[#12372A]">{product.name}</div>
                    <div className="text-[11px] text-[#8A9A8F]">{product.form} × {quantity} • {product.mizaj}</div>
                  </div>
                  <div className="text-[13px] font-medium text-[#12372A]">₹{product.price * quantity}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-[#E8E0D5] pt-4 space-y-2 text-[13px]">
              <div className="flex justify-between text-[#6B7A6F]"><span>Subtotal</span><span>₹{subtotal}</span></div>
              <div className="flex justify-between text-[#6B7A6F]"><span>Shipping</span><span>{shipping === 0 ? "Free (₹999+)" : `₹${shipping}`}</span></div>
              {form.payment === "cod" && <div className="flex justify-between text-[#6B7A6F]"><span>COD Fee</span><span>₹{storeContact.codExtra}</span></div>}
              <div className="flex justify-between font-semibold text-[#12372A] text-[16px] pt-2 border-t border-[#E8E0D5]"><span>Total</span><span>₹{total + (form.payment === "cod" ? storeContact.codExtra : 0)}</span></div>
            </div>

            <div className="mt-6 rounded-2xl bg-[#F5F1E8] p-4">
              <div className="text-[11px] tracking-[0.15em] uppercase font-bold text-[#12372A]">Expected Delivery</div>
              <div className="mt-1 text-[13px] text-[#5A6D62]">Fresh preparation: <b className="text-[#12372A]">Dispatch in 24h</b> • Delhi 1-2 days, Others 2-4 days</div>
            </div>

            <div className="mt-4 text-[11px] leading-4 text-[#8A9A8F] text-center">Need urgently? Call Dawakhana: <a href={getTelLink()} className="font-bold text-[#12372A] underline">{storeContact.phoneDisplay}</a> • {storeContact.consultationHours}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
