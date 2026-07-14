import { storeContact, getWhatsAppLink, getTelLink } from "@/lib/contact";
import Link from "next/link";

export default function ContactPage() {
  return (
    <div className="bg-[#FDFCF8] min-h-screen py-12 md:py-20">
      <div className="mx-auto max-w-[1440px] px-6 md:px-8">
        <div className="max-w-3xl">
          <div className="text-[11px] tracking-[0.3em] uppercase text-[#C6A86F]">Raabta • Contact</div>
          <h1 className="mt-4 font-serif text-[44px] md:text-[56px] leading-[0.9] text-[#12372A]">Visit our <span className="italic">dawakhana</span> or message Hakim.</h1>
          <p className="mt-4 text-[15px] leading-6 text-[#5A6D62]">We reply on WhatsApp within 2 hours during {storeContact.consultationHours}. For emergency, please visit nearest hospital — Unani is for chronic mizaj correction, not emergency.</p>
        </div>

        <div className="mt-12 grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-5 space-y-4">
            <div className="rounded-[24px] border border-[#EFE9DE] bg-white p-7">
              <h3 className="font-serif text-[20px] text-[#12372A]">{storeContact.storeName}</h3>
              <div className="mt-4 space-y-4 text-[14px] leading-6 text-[#5A6D62]">
                <div className="flex gap-3"><span>📍</span><span>{storeContact.fullAddress}<br />{storeContact.addressLine1}, {storeContact.addressLine2}<br />{storeContact.city} – {storeContact.pincode}</span></div>
                <div className="flex gap-3"><span>📞</span><a href={getTelLink()} className="font-semibold text-[#12372A] hover:underline">{storeContact.phoneDisplay}</a></div>
                <div className="flex gap-3"><span>✉️</span><a href={`mailto:${storeContact.email}`} className="text-[#12372A] hover:underline">{storeContact.email}</a></div>
                <div className="flex gap-3"><span>⏰</span><span>{storeContact.consultationHours} • 6 days (Friday half-day)</span></div>
                <div className="flex gap-3"><span>👨‍⚕️</span><span>{storeContact.hakimName} — {storeContact.hakimDegree}</span></div>
              </div>
              <div className="mt-6 flex gap-2">
                <a href={getWhatsAppLink()} target="_blank" className="flex-1 rounded-full bg-[#12372A] py-3 text-center text-[12px] font-bold uppercase tracking-widest text-white">WhatsApp Hakim</a>
                <a href={storeContact.googleMapUrl} target="_blank" className="rounded-full border border-[#12372A] px-6 py-3 text-[12px] font-bold uppercase tracking-widest text-[#12372A]">Google Maps</a>
              </div>
            </div>

            <div className="rounded-[24px] bg-[#12372A] p-7 text-[#F5E6C8]">
              <div className="text-[11px] tracking-[0.2em] uppercase font-bold">Hakimi Guidance</div>
              <p className="mt-3 text-[13px] leading-6 text-[#C9C2B2]">When you message, please share: Age, weight, main takleef, existing dawai, sleep & hazm details, and your city. Hakim will reply with nuskha, parhez and Arq suggestion. Free for first consultation.</p>
            </div>
          </div>

          <div className="col-span-12 md:col-span-7">
            <div className="rounded-[24px] border border-[#EFE9DE] bg-white p-7 md:p-8">
              <h3 className="font-serif text-[22px] text-[#12372A]">Send a message</h3>
              <form className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4" action={getWhatsAppLink()} method="get" target="_blank">
                <div>
                  <label className="text-[11px] uppercase tracking-widest text-[#8A9A8F]">Your Name</label>
                  <input required placeholder="Mohd. Ahmed" className="mt-2 w-full rounded-full border border-[#E8E0D5] bg-[#FDFCF8] px-5 py-3 text-[13px] focus:outline-none focus:border-[#12372A]" />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-widest text-[#8A9A8F]">Phone</label>
                  <input required placeholder="+91 ..." className="mt-2 w-full rounded-full border border-[#E8E0D5] bg-[#FDFCF8] px-5 py-3 text-[13px] focus:outline-none" />
                </div>
                <div className="md:col-span-2">
                  <label className="text-[11px] uppercase tracking-widest text-[#8A9A8F]">Mizaj if known</label>
                  <select className="mt-2 w-full rounded-full border border-[#E8E0D5] bg-[#FDFCF8] px-5 py-3 text-[13px]">
                    <option>Not sure</option>
                    <option>Damvi – Hot Moist</option>
                    <option>Safravi – Hot Dry</option>
                    <option>Balghami – Cold Moist</option>
                    <option>Saudavi – Cold Dry</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="text-[11px] uppercase tracking-widest text-[#8A9A8F]">Takleef / Symptoms</label>
                  <textarea required rows={5} placeholder="Describe sleep, digestion, pain, existing medicines..." className="mt-2 w-full rounded-2xl border border-[#E8E0D5] bg-[#FDFCF8] px-5 py-3 text-[13px] focus:outline-none"></textarea>
                </div>
                <div className="md:col-span-2">
                  <button type="submit" className="w-full rounded-full bg-[#12372A] py-4 text-[12px] font-bold tracking-[0.2em] uppercase text-white">Send via WhatsApp to {storeContact.phoneDisplay}</button>
                  <p className="mt-2 text-center text-[11px] text-[#8A9A8F]">This will open WhatsApp with pre-filled message. No data stored on our server.</p>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-dashed border-[#C6A86F]/40 bg-[#F5F1E8] p-4 text-center text-[12px] text-[#6B7A6F]">
          How to edit: Open <code className="rounded bg-white px-2 py-1 text-[#12372A]">src/lib/contact.ts</code> and change phone, email, address. All pages update automatically. Then run build.
        </div>
      </div>
    </div>
  );
}
