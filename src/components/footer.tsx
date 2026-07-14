import Link from "next/link";
import { storeContact, getWhatsAppLink, getTelLink } from "@/lib/contact";

export function Footer() {
  return (
    <footer className="bg-[#0F231C] text-[#C9C2B2]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-8 py-16 grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5E6C8] text-[#12372A] font-serif text-[18px] font-bold">ن</div>
            <div>
              <div className="font-serif text-[18px] font-bold tracking-wide text-[#F5E6C8]">{storeContact.shortName}</div>
              <div className="text-[10px] tracking-[0.3em] uppercase -mt-1 opacity-70">Unani Medical Store • Since {storeContact.founded}</div>
            </div>
          </div>
          <p className="mt-6 text-[14px] leading-6 text-[#A9A297] max-w-[32ch]">
            Preserving Hikmat since {storeContact.founded} from our dawakhana in Old Delhi. Handcrafted Majoons, Khamiras & Sharbat as per Bayaz-e-Kabir and Al-Qanoon.
          </p>
          <div className="mt-6 flex gap-3">
            {["GMP", "AYUSH", storeContact.founded].map((t) => (
              <span key={t} className="rounded-full border border-[#2E453C] px-3 py-1 text-[10px] tracking-[0.2em] uppercase">{t}</span>
            ))}
          </div>
          <div className="mt-6 space-y-2 text-[13px] text-[#A9A297]">
            <a href={getTelLink()} className="block hover:text-[#F5E6C8]">{storeContact.phoneDisplay} • {storeContact.consultationHours}</a>
            <a href={`mailto:${storeContact.email}`} className="block hover:text-[#F5E6C8]">{storeContact.email}</a>
            <a href={storeContact.googleMapUrl} target="_blank" className="block hover:text-[#F5E6C8]">{storeContact.fullAddress}</a>
          </div>
        </div>

        <div className="md:col-span-2">
          <h4 className="text-[12px] tracking-[0.2em] uppercase text-[#F5E6C8]">Collections</h4>
          <div className="mt-4 flex flex-col gap-3 text-[14px] text-[#A9A297]">
            <Link href="/products?collection=digestive-wellness">Digestive</Link>
            <Link href="/products?collection=respiratory-relief">Respiratory</Link>
            <Link href="/products?collection=vitality-vigor">Vitality</Link>
            <Link href="/products?collection=joint-muscle">Joint & Muscle</Link>
          </div>
        </div>

        <div className="md:col-span-2">
          <h4 className="text-[12px] tracking-[0.2em] uppercase text-[#F5E6C8]">Heritage</h4>
          <div className="mt-4 flex flex-col gap-3 text-[14px] text-[#A9A297]">
            <span>{storeContact.hakimName}</span>
            <span>Mizaj Philosophy</span>
            <span>Process of Kushta</span>
            <Link href="/contact" className="hover:text-[#F5E6C8]">Visit Dawakhana</Link>
          </div>
        </div>

        <div className="md:col-span-4">
          <h4 className="text-[12px] tracking-[0.2em] uppercase text-[#F5E6C8]">Get Unani Guidance</h4>
          <p className="mt-4 text-[13px] text-[#A9A297]">Hakim available {storeContact.consultationHours}. Get mizaj analysis & dosage.</p>
          <div className="mt-4 flex gap-2">
            <a href={getWhatsAppLink()} target="_blank" className="flex-1 rounded-full bg-[#1B342B] border border-[#2E453C] px-5 py-3 text-[13px] text-center text-[#F5E6C8] hover:bg-[#234038]">WhatsApp: {storeContact.phoneDisplay}</a>
            <a href={`mailto:${storeContact.email}`} className="rounded-full bg-[#F5E6C8] px-6 py-3 text-[12px] font-bold tracking-widest uppercase text-[#0F231C]">Email</a>
          </div>
          <div className="mt-8 text-[11px] leading-5 tracking-wide text-[#6B7A6F]">
            {storeContact.fullAddress} • {storeContact.licenseText} • These are traditional formulations, not a substitute for medical advice.
          </div>
        </div>
      </div>

      <div className="border-t border-[#1C352C] py-6 text-center text-[11px] tracking-[0.18em] uppercase text-[#6B7A6F]">
        © {new Date().getFullYear()} {storeContact.storeName} • Shifa Min Janibillah • {storeContact.instagram}
      </div>
    </footer>
  );
}
