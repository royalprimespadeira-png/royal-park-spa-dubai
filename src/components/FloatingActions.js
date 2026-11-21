"use client";

function PhoneIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function WhatsAppIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.457h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function FloatingActions({
  phone = "+971501234567",
  whatsapp = "971501234567",
}) {
  const whatsappUrl = `https://wa.me/${whatsapp}?text=${encodeURIComponent(
    "Hello Royal Park Spa, I want to book an appointment."
  )}`;

  return (
    <aside
      className="fixed bottom-4 right-3 z-[90] flex flex-col items-end gap-3 sm:bottom-5 sm:right-5"
      aria-label="Quick booking actions"
    >
      <a
        href={`tel:${phone}`}
        className="flex h-14 min-w-[150px] items-center justify-center gap-2.5 rounded-full border-2 border-[#dfc5a6]/70 bg-[#160f0b]/95 px-5 text-sm font-semibold text-[#fcf9f4] shadow-[0_10px_32px_rgba(0,0,0,0.65)] backdrop-blur-md transition-all hover:-translate-x-0.5 hover:border-[#f3e5d3] sm:min-w-[170px]"
        aria-label="Call Royal Park Spa"
        title="Call Royal Park Spa"
      >
        <PhoneIcon className="h-6 w-6 text-[#dfc5a6]" />
        <span>Call Now</span>
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-14 min-w-[150px] items-center justify-center gap-2.5 rounded-full border-2 border-[#4ade80]/70 bg-[#243525]/95 px-5 text-sm font-semibold text-[#e3f7e5] shadow-[0_10px_32px_rgba(0,0,0,0.65)] backdrop-blur-md transition-all hover:-translate-x-0.5 hover:bg-[#2e4530] sm:min-w-[170px]"
        aria-label="Book on WhatsApp"
        title="Book on WhatsApp"
      >
        <WhatsAppIcon className="h-6 w-6 text-[#4ade80]" />
        <span>WhatsApp</span>
      </a>
    </aside>
  );
}
