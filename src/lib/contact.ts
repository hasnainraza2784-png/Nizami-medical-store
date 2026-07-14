/**
 * Central Contact Config — Edit this one file to change all contact info site-wide.
 * After editing, rebuild is automatic in preview. No need to touch other files.
 */
export const storeContact = {
  storeName: "Nizami Unani Medical Store",
  shortName: "NIZAMI",
  urduName: "نظامی یونانی دواخانہ",
  founded: "1947",
  hakimName: "Hakim Nasim Ahmad Nizami",
  hakimDegree: "BUMS, MD (Unani) – 4th Gen",
  phoneDisplay: "+91 95651 67407",
  phoneRaw: "919565167417", // for wa.me — no +, no spaces
  email: "shifa@nizamiunani.com",
  consultationHours: "10am–7pm IST",
  addressLine1: "Nizami Unani Dawakhana, Surat",
  addressLine2: "42street, Rampur",
  city: "Delhi",
  pincode: "110006",
  fullAddress: "Nizami Unani Dawakhana, Rampura, Surat, Gujrat-110006",
  licenseText: "Licensed under Delhi AYUSH Dept.",
  googleMapUrl: "https://maps.google.com/?q=Rampura+Surat+Gujrat",
  instagram: "nasim_21392",
  whatsappDefaultMessage: "As-salamu Alaikum Hakim Sahab, I need guidance for my mizaj...",
  codExtra: 40,
} as const;

export const getWhatsAppLink = (message?: string) => {
  const msg = encodeURIComponent(message || storeContact.whatsappDefaultMessage);
  return `https://wa.me/${storeContact.phoneRaw}?text=${msg}`;
};

export const getTelLink = () => `tel:+${storeContact.phoneRaw}`;
