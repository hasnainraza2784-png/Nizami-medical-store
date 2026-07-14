import { products } from "@/lib/data";
import { ProductGridClient } from "@/components/product-grid-client";
import { storeContact, getWhatsAppLink } from "@/lib/contact";

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ [k: string]: string | undefined }> }) {
  const sp = await searchParams;
  const initialCollection = sp.collection || undefined;

  return (
    <div className="py-10 md:py-14 bg-[#FDFCF8]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-8 pb-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E8E0D5] bg-white px-4 py-1.5 text-[11px] tracking-[0.2em] uppercase text-[#6B7A6F]">
          Bayaz-e-Qarabadeen • {products.length} Classical Nuskhe
        </div>
        <h1 className="mt-6 font-serif text-[42px] md:text-[56px] leading-[0.9] text-[#12372A]">Complete <span className="italic font-light">Dawakhana</span> Collection</h1>
        <p className="mt-4 max-w-[56ch] text-[15px] leading-6 text-[#5A6D62]">All remedies prepared in small batches at {storeContact.addressLine1} dawakhana. Filter by Mizaj, Qiwam and Marz for precise Hakimi guidance. Free consultation on <a href={getWhatsAppLink()} target="_blank" className="underline font-semibold text-[#12372A]">WhatsApp: {storeContact.phoneDisplay}</a></p>
      </div>
      <ProductGridClient products={products} initialCollection={initialCollection} />
    </div>
  );
}
