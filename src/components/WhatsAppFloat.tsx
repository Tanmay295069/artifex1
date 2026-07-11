import { FaWhatsapp } from "react-icons/fa";

const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";
const href = `https://wa.me/${number}?text=Hi%20I%20want%20to%20know%20about%20Artifex%20courses`;

export default function WhatsAppFloat() {
  if (!number) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-2xl shadow-green-500/40 transition hover:scale-105"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp size={28} />
    </a>
  );
}
