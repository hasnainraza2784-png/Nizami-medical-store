import Link from "next/link";
import { collections, products, reviews } from "@/lib/data";
import { ProductCard } from "@/components/product-card";

export default function HomePage() {
  const bestsellers = products.filter(p => p.bestseller).slice(0, 4);
  const featured = products.filter(p => p.featured).slice(0, 8);

  return (
    <div className="w-full overflow-hidden">
      {/* HERO */}
      <section className="relative mx-auto max-w-[1440px] px-6 md:px-8 pt-10 md:pt-14 pb-12">
        <div className="grid grid-cols-12 gap-8 items-center">
          <div className="col-span-12 lg:col-span-6 relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E8E0D5] bg-white px-4 py-1.5 text-[11px] tracking-[0.18em] uppercase text-[#6B7A6F]">
              <span className="h-2 w-2 rounded-full bg-[#2E7A5A] animate-pulse" />
              Dawakhana Open • Hakim Consultation Live
            </div>

            <h1 className="mt-6 font-serif text-[44px] md:text-[64px] leading-[0.95] tracking-[-0.02em] text-[#10281F]">
              Healing rooted in
              <span className="relative inline-block ml-3">
                <span className="relative z-10 italic font-[400] text-[#C6A86F]">Hikmat</span>
                <span className="absolute bottom-2 left-0 right-0 h-3 bg-[#F5E6C8] -z-0" />
              </span>
              <span className="block mt-2 text-[40px] md:text-[58px] font-[300]">for today&apos;s Mizaj</span>
            </h1>

            <div className="mt-6 flex items-start gap-4">
              <div className="hidden md:block h-[1px] w-16 mt-3 bg-[#C6A86F]" />
              <p className="max-w-[48ch] text-[16px] leading-7 text-[#5A6D62]">
                Fourth generation Unani dawakhana from Ballimaran, Delhi. We grind, decoct and calcine as per <em>Bayaz-e-Kabir</em> — no ready-made powders, no shortcuts. For those ill, we seek Shifa, not just symptom relief.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products" className="rounded-full bg-[#12372A] px-8 py-4 text-[12px] tracking-[0.2em] uppercase font-bold text-white hover:bg-[#0F2E22] transition">
                Explore Remedies →
              </Link>
              <Link href="#heritage" className="rounded-full border border-[#12372A] px-8 py-4 text-[12px] tracking-[0.2em] uppercase font-bold text-[#12372A] hover:bg-[#12372A] hover:text-white transition">
                Our Philosophy
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#E8E0D5] pt-8 max-w-[520px]">
              <div>
                <div className="font-serif text-[28px] text-[#12372A]">75+</div>
                <div className="text-[11px] tracking-[0.15em] uppercase text-[#8A9A8F]">Years of Dawakhana</div>
              </div>
              <div>
                <div className="font-serif text-[28px] text-[#12372A]">4th</div>
                <div className="text-[11px] tracking-[0.15em] uppercase text-[#8A9A8F]">Gen. Hakim Family</div>
              </div>
              <div>
                <div className="font-serif text-[28px] text-[#12372A]">18k+</div>
                <div className="text-[11px] tracking-[0.15em] uppercase text-[#8A9A8F]">Families Healed</div>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-6 relative">
            <div className="relative aspect-[4/3.2] lg:aspect-[4/4] overflow-hidden rounded-[32px] bg-[#EFE9DE]">
              <img src="https://images.pexels.com/photos/18899383/pexels-photo-18899383.jpeg?auto=compress&cs=tinysrgb&w=1000" alt="Unani dawakhana" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F231C]/40 via-transparent to-transparent" />

              {/* Floating card */}
              <div className="absolute bottom-5 left-5 right-5 md:left-6 md:right-auto md:w-[340px] rounded-[20px] bg-white/90 backdrop-blur-xl border border-white p-4 shadow-[0_20px_40px_rgba(0,0,0,0.15)] animate-float">
                <div className="flex gap-3">
                  <img src={products[0].images[0]} className="h-16 w-16 rounded-xl object-cover" alt="" />
                  <div>
                    <div className="text-[11px] tracking-widest uppercase text-[#8A9A8F]">Today&apos;s Nuskha</div>
                    <div className="font-serif text-[15px] text-[#12372A]">{products[0].name} • {products[0].weight}</div>
                    <div className="text-[12px] text-[#6B7A6F]">{products[0].mizaj} • Warm milk after</div>
                  </div>
                </div>
                <div className="mt-3 h-[1px] bg-[#E8E0D5]" />
                <div className="mt-3 flex justify-between text-[11px] text-[#6B7A6F]"><span>Mizaj Check: Sard Tar</span><span className="text-[#2E7A5A]">✓ Suitable</span></div>
              </div>
            </div>

            {/* Decoration */}
            <div className="absolute -right-6 -top-6 hidden md:flex h-[120px] w-[120px] items-center justify-center rounded-full border border-dashed border-[#C6A86F]/40">
              <div className="h-[84px] w-[84px] rounded-full bg-[#F5E6C8] flex items-center justify-center font-serif text-[12px] tracking-[0.2em] uppercase text-[#12372A] text-center leading-tight">AYUSH<br/>GMP<br/>★</div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-y border-[#E8E0D5] bg-white">
        <div className="mx-auto max-w-[1440px] px-6 md:px-8 flex flex-wrap justify-between gap-6 py-4 text-[11px] tracking-[0.18em] uppercase text-[#6B7A6F]">
          <span>✓ Hand Pounded • No Grinder Heat</span>
          <span>✓ Sugar from Dhampur, Not Synthetic</span>
          <span>✓ Arq Distilled In Copper Deg</span>
          <span>✓ Kushta Purified 7 Times</span>
          <span className="text-[#12372A] font-bold">Est. Chandni Chowk 1947</span>
        </div>
      </section>

      {/* COLLECTIONS */}
      <section id="collections" className="mx-auto max-w-[1440px] px-6 md:px-8 py-16 md:py-24">
        <div className="flex flex-wrap justify-between items-end gap-6">
          <div>
            <div className="text-[11px] tracking-[0.3em] uppercase text-[#C6A86F]">Majmooa-e-Advia</div>
            <h2 className="mt-3 font-serif text-[36px] md:text-[48px] leading-[0.95] text-[#12372A]">Formulated by <span className="italic font-light">Mizaj</span>, not just symptoms.</h2>
          </div>
          <p className="max-w-[40ch] text-[14px] leading-6 text-[#6B7A6F]">In Unani, every illness has a temperament. Select your concern and Hakim will guide the Qiwam. All preparations noted from Ibn Sina&apos;s Al-Qanoon.</p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-5">
          {collections.map((c, i) => (
            <Link key={c.slug} href={`/products?collection=${c.slug}`} className={`group relative overflow-hidden rounded-[24px] ${i === 0 ? "md:col-span-8" : i === 1 ? "md:col-span-4" : "md:col-span-4"} aspect-[4/2.8] md:aspect-[4/3]`}>
              <img src={c.image} alt={c.name} className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.08]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F231C] via-[#0F231C]/40 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <div className="text-[11px] tracking-[0.2em] uppercase text-[#F5E6C8]/70">{c.urdu} • {c.productCount} Nuskhe</div>
                <h3 className="mt-2 font-serif text-[26px] leading-none text-white">{c.name}</h3>
                <p className="mt-2 max-w-[32ch] text-[13px] leading-5 text-white/70 line-clamp-2">{c.description}</p>
                <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[11px] tracking-[0.15em] uppercase text-[#12372A]">Explore →</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section className="bg-white border-y border-[#E8E0D5] py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-8">
          <div className="flex justify-between items-end">
            <h2 className="font-serif text-[32px] md:text-[40px] text-[#12372A]">Hakim&apos;s Most Prescribed</h2>
            <Link href="/products?sort=bestseller" className="hidden md:inline text-[12px] tracking-[0.2em] uppercase text-[#12372A] border-b border-[#12372A] pb-1">View All Bestsellers</Link>
          </div>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {bestsellers.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      </section>

      {/* Heritage */}
      <section id="heritage" className="mx-auto max-w-[1440px] px-6 md:px-8 py-20 md:py-28">
        <div className="grid grid-cols-12 gap-10 items-center">
          <div className="col-span-12 md:col-span-6">
            <div className="relative rounded-[32px] overflow-hidden bg-[#E8EDE6] aspect-[4/3]">
              <img src="https://images.pexels.com/photos/7526062/pexels-photo-7526062.jpeg?auto=compress&cs=tinysrgb&w=1000" className="h-full w-full object-cover" alt="mortar" />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[#FDFCF8] p-5 flex gap-4">
                <div className="h-12 w-12 rounded-full bg-[#12372A] text-white flex items-center justify-center font-serif">ن</div>
                <div>
                  <div className="text-[13px] font-semibold text-[#12372A]">Hakim Nizami Family</div>
                  <div className="text-[12px] text-[#6B7A6F] leading-5">Ballimaran Gali Qasim Jan • Since 1947 • Currently 4th gen Hakim Faiyaz Nizami BUMS, MD</div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-12 md:col-span-6">
            <div className="text-[11px] tracking-[0.3em] uppercase text-[#C6A86F]">Tibb-e-Unani Ki Riwayat</div>
            <h2 className="mt-4 font-serif text-[38px] md:text-[52px] leading-[0.9] text-[#12372A]">We don&apos;t <span className="italic font-light">manufacture</span>. We <span className="underline decoration-[#C6A86F] decoration-4 underline-offset-8">prepare</span>.</h2>
            <div className="mt-6 space-y-4 text-[15px] leading-7 text-[#5A6D62]">
              <p>Every Kushta is wrapped in leaves, sealed with Multani mitti, and fired in cow dung cakes for 8 hours—not electric muffle furnaces. Sharbat is preserved with grape history, not sodium benzoate.</p>
              <p>Unani is not alternative when your Mizaj is cold and wet and the medicine is hot and dry. It is mechanics of the body&apos;s equilibrium. At Nizami, we ask about your sleep, dreams, skin, bowels—before recommending a Majoon.</p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { k: "Tahqeeq", v: "Ingredients verified by TLC & microscopic analysis" },
                { k: "Qiwam", v: "Honey or Qand consistency tested on water drop" },
                { k: "Ijazat", v: "Formulas cross-checked by Bayaz & Qarabadeen" },
                { k: "Shifa", v: "Shifa Min Janib Allah – Healing is from Allah" },
              ].map(f => (
                <div key={f.k} className="rounded-2xl border border-[#EFE9DE] bg-white p-4">
                  <div className="text-[11px] tracking-[0.2em] uppercase font-bold text-[#12372A]">{f.k}</div>
                  <div className="mt-1 text-[13px] leading-5 text-[#6B7A6F]">{f.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Grid */}
      <section className="bg-[#F5F1E8] py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-8">
          <div className="flex justify-between items-end">
            <h2 className="font-serif text-[32px] md:text-[40px] text-[#12372A]">Fresh from Kharal</h2>
            <div className="text-[12px] tracking-wide text-[#6B7A6F]">Small batches prepared weekly • Bayan-e-Qadim</div>
          </div>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featured.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
          <div className="mt-10 text-center">
            <Link href="/products" className="inline-flex rounded-full bg-[#12372A] px-10 py-4 text-[12px] tracking-[0.2em] uppercase font-bold text-white">View All 18 Remedies</Link>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="mx-auto max-w-[1440px] px-6 md:px-8 py-20">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 md:col-span-4">
            <div className="text-[11px] tracking-[0.3em] uppercase text-[#C6A86F]">Sada-e-Khalq</div>
            <h2 className="mt-4 font-serif text-[36px] leading-[0.95] text-[#12372A]">Voices from our <span className="italic">dawakhana</span>.</h2>
            <div className="mt-6 flex items-center gap-3">
              <div className="font-serif text-[48px] leading-none text-[#12372A]">4.8</div>
              <div><div className="text-[#C6A86F]">★★★★★</div><div className="text-[11px] tracking-wide uppercase text-[#8A9A8F]">From 1,247 verified buyers</div></div>
            </div>
          </div>
          <div className="col-span-12 md:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            {reviews.slice(0, 4).map(r => (
              <div key={r.id} className="rounded-[20px] border border-[#EFE9DE] bg-white p-6">
                <div className="flex justify-between">
                  <div className="text-[#C6A86F] text-[13px]">{"★".repeat(r.rating)}</div>
                  <div className="text-[11px] text-[#8A9A8F]">{r.date}</div>
                </div>
                <h4 className="mt-3 font-serif text-[16px] text-[#12372A]">{r.title}</h4>
                <p className="mt-2 text-[13px] leading-6 text-[#5A6D62] line-clamp-4">{r.content}</p>
                <div className="mt-4 flex items-center justify-between text-[11px] text-[#8A9A8F]">
                  <span>{r.author} • {r.location}</span>
                  {r.verified && <span className="rounded-full bg-[#E8EDE6] px-2 py-1 text-[10px] uppercase">Verified ✓</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
