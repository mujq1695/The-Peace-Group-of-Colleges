import { FaWhatsapp } from "react-icons/fa6";

export default function WhatsAppButton() {
  return (
    <a
      href="https://api.whatsapp.com/send?phone=923423131444"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with PEACE on WhatsApp"
      className="on-dark group fixed bottom-5 right-5 z-40 flex items-center gap-2 overflow-hidden rounded-lg bg-navy py-3 pl-3 pr-3 text-white shadow-lg transition-all hover:pr-5"
    >
      <span className="flex h-6 w-6 shrink-0 items-center justify-center text-accent">
        <FaWhatsapp size={22} aria-hidden="true" />
      </span>
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:max-w-xs">
        Chat on WhatsApp
      </span>
    </a>
  );
}
