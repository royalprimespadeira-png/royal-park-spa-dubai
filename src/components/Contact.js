"use client";

import { useState } from "react";
import { contactData as defaultContactInfo } from "@/data/contact";
import { servicesData } from "@/data/services";

function MapPinIcon({ className = "w-5 h-5 text-[#dfc5a6]" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function PhoneIcon({ className = "w-5 h-5 text-[#dfc5a6]" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function WhatsAppIcon({ className = "w-5 h-5 text-[#4ade80]" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.457h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function MailIcon({ className = "w-5 h-5 text-[#dfc5a6]" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function ClockIcon({ className = "w-5 h-5 text-[#dfc5a6]" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

export default function Contact({
  contact = defaultContactInfo,
  className = "",
}) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: servicesData[0]?.title || "Full Body Massage",
    date: "",
    time: "Evening (06:00 PM - 10:00 PM)",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Hello Royal Park Spa Deira Dubai,\n\nI want to book an appointment:\nName: ${formData.name}\nPhone: ${formData.phone}\nService: ${formData.service}\nDate: ${formData.date || "Today / Earliest"}\nTime: ${formData.time}\nNote: ${formData.message || "None"}`;
    const url = `https://wa.me/${contact.whatsapp.number}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className={`relative w-full bg-[#0d0806] text-[#f7f2ea] py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-10 lg:px-16 overflow-hidden select-none ${className}`}
    >
      {/* Ambient background glow accents */}
      <div className="absolute top-1/4 -left-32 w-80 h-80 bg-[#8d735b]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-[#dfc5a6]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-[1440px] mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16 md:mb-20">
          <span className="text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.25em] text-[#dfc5a6] font-medium block mb-2 sm:mb-3">
            RESERVATIONS & INQUIRIES
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl lg:text-[54px] font-normal text-[#fcf9f4] leading-[1.1] tracking-tight">
            Connect With Our Sanctuary
          </h2>
          <div className="w-12 sm:w-14 h-[1.5px] bg-[#d3c0ad]/70 mx-auto my-3 sm:my-5" />
          <p className="text-[#c7b7a6] text-xs sm:text-sm md:text-base font-light leading-relaxed">
            Located in prime Deira Dubai, open daily with private luxury suites and personalized holistic care.
          </p>
        </div>

        {/* 2-Column Layout: Form on Left, Contact Details on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-stretch mb-10 sm:mb-16">
          
          {/* ==================== LEFT COLUMN: CONTACT / BOOKING FORM ==================== */}
          <div className="lg:col-span-7 bg-[#160f0b]/95 border border-[#8d735b]/50 rounded-2xl sm:rounded-[36px] p-5 sm:p-8 md:p-10 shadow-2xl flex flex-col justify-between">
            <div>
              <div className="mb-5 sm:mb-8">
                <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#dfc5a6] font-medium block mb-1">
                  BOOKING REQUEST
                </span>
                <h3 className="font-serif text-xl sm:text-3xl text-[#fcf9f4] font-normal">
                  Reserve Your Treatment
                </h3>
                <p className="text-[#a4917e] text-xs sm:text-sm font-light mt-1">
                  Fill in your details for instant confirmation via WhatsApp or phone.
                </p>
              </div>

              {submitted ? (
                <div className="p-6 sm:p-8 text-center bg-[#241812] border border-[#8d735b]/50 rounded-2xl">
                  <span className="font-serif text-xl sm:text-2xl text-[#fcf9f4] block mb-2">
                    Thank You, {formData.name || "Guest"}!
                  </span>
                  <p className="text-[#c7b7a6] text-xs sm:text-sm mb-6 font-light">
                    Your reservation details have been prepared and our concierge is ready to confirm your session.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="bg-[#dfc5a6] text-[#2c1d14] rounded-full px-6 py-2.5 text-xs font-medium cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#d5c3af] mb-1 font-medium">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alexander Smith"
                        className="w-full bg-[#1e140e] border border-[#8d735b]/40 focus:border-[#dfc5a6] rounded-xl px-4 py-3 text-base sm:text-sm text-[#fcf9f4] placeholder-[#7d6e61] outline-none transition-colors"
                      />
                    </div>

                    {/* Phone / WhatsApp */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#d5c3af] mb-1 font-medium">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+971 50 123 4567"
                        className="w-full bg-[#1e140e] border border-[#8d735b]/40 focus:border-[#dfc5a6] rounded-xl px-4 py-3 text-base sm:text-sm text-[#fcf9f4] placeholder-[#7d6e61] outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                    {/* Service Selection */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#d5c3af] mb-1 font-medium">
                        Preferred Therapy
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full bg-[#1e140e] border border-[#8d735b]/40 focus:border-[#dfc5a6] rounded-xl px-4 py-3 text-base sm:text-sm text-[#fcf9f4] outline-none transition-colors cursor-pointer"
                      >
                        {servicesData.map((s) => (
                          <option key={s.id} value={s.title} className="bg-[#1e140e] text-[#fcf9f4]">
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Preferred Time Slot */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#d5c3af] mb-1 font-medium">
                        Preferred Time
                      </label>
                      <select
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        className="w-full bg-[#1e140e] border border-[#8d735b]/40 focus:border-[#dfc5a6] rounded-xl px-4 py-3 text-base sm:text-sm text-[#fcf9f4] outline-none transition-colors cursor-pointer"
                      >
                        <option className="bg-[#1e140e]">Morning (10:00 AM - 01:00 PM)</option>
                        <option className="bg-[#1e140e]">Afternoon (01:00 PM - 05:00 PM)</option>
                        <option className="bg-[#1e140e]">Evening (05:00 PM - 09:00 PM)</option>
                        <option className="bg-[#1e140e]">Late Night (09:00 PM - 02:00 AM)</option>
                      </select>
                    </div>
                  </div>

                  {/* Special Notes / Message */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#d5c3af] mb-1 font-medium">
                      Special Requests / Notes (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Pressure preference, preferred therapist, or inquiries..."
                      className="w-full bg-[#1e140e] border border-[#8d735b]/40 focus:border-[#dfc5a6] rounded-xl px-4 py-2.5 text-base sm:text-sm text-[#fcf9f4] placeholder-[#7d6e61] outline-none transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-[#dfc5a6] hover:bg-[#ebd8c5] text-[#2c1d14] rounded-xl py-3.5 sm:py-4 text-sm sm:text-base font-medium tracking-wide shadow-xl transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Send Booking Request</span>
                    <WhatsAppIcon className="w-4 h-4 text-[#165b2e]" />
                  </button>
                </form>
              )}
            </div>

            <p className="text-[11px] text-[#8e7e70] font-light mt-3 sm:mt-4 text-center">
              🔒 Instant confirmation via WhatsApp & Call • Deira Dubai
            </p>
          </div>

          {/* ==================== RIGHT COLUMN: DETAILED CONTACT INFORMATION ==================== */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3.5 sm:gap-4">
            
            {/* 1. Address Card */}
            <div className="bg-[#160f0b]/95 border border-[#8d735b]/45 hover:border-[#dfc5a6] rounded-2xl p-4 sm:p-6 transition-all duration-300 shadow-xl group">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#251811] border border-[#8d735b]/50 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                  <MapPinIcon className="w-5 h-5 text-[#dfc5a6]" />
                </div>
                <div>
                  <span className="text-[10px] sm:text-[11px] uppercase tracking-wider text-[#dfc5a6] font-medium block mb-1">
                    SANCTUARY ADDRESS
                  </span>
                  <h4 className="font-serif text-base sm:text-xl text-[#fcf9f4] font-normal leading-snug">
                    {contact.address.line1}
                  </h4>
                  <p className="text-[#c5b5a4] text-xs sm:text-sm font-light mt-0.5 sm:mt-1">
                    {contact.address.line2}
                  </p>
                  <p className="text-[#a4917e] text-[11px] sm:text-xs font-light mt-1">
                    📍 {contact.address.landmark}
                  </p>
                </div>
              </div>
            </div>

            {/* 2. Direct Phone & WhatsApp Card */}
            <div className="bg-[#160f0b]/95 border border-[#8d735b]/45 hover:border-[#dfc5a6] rounded-2xl p-4 sm:p-6 transition-all duration-300 shadow-xl group">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#251811] border border-[#8d735b]/50 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                  <PhoneIcon className="w-5 h-5 text-[#dfc5a6]" />
                </div>
                <div className="flex-1">
                  <span className="text-[10px] sm:text-[11px] uppercase tracking-wider text-[#dfc5a6] font-medium block mb-1">
                    PHONE & WHATSAPP
                  </span>
                  
                  <div className="flex flex-col gap-1 mt-1">
                    {contact.phones.map((p, idx) => (
                      <a
                        key={idx}
                        href={`tel:${p.number}`}
                        className="text-[#fcf9f4] hover:text-[#dfc5a6] text-sm sm:text-base font-medium transition-colors inline-block"
                      >
                        {p.display}
                      </a>
                    ))}
                  </div>

                  <a
                    href={`https://wa.me/${contact.whatsapp.number}?text=${encodeURIComponent(contact.whatsapp.defaultMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-2.5 sm:mt-3 bg-[#243525] hover:bg-[#2e4530] border border-[#446d47] text-[#d6ecd8] hover:text-white rounded-full px-4 py-1.5 text-xs font-medium transition-all shadow-sm cursor-pointer"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 text-[#4ade80]" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* 3. Email / Gmail Card */}
            <div className="bg-[#160f0b]/95 border border-[#8d735b]/45 hover:border-[#dfc5a6] rounded-2xl p-4 sm:p-6 transition-all duration-300 shadow-xl group">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#251811] border border-[#8d735b]/50 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                  <MailIcon className="w-5 h-5 text-[#dfc5a6]" />
                </div>
                <div>
                  <span className="text-[10px] sm:text-[11px] uppercase tracking-wider text-[#dfc5a6] font-medium block mb-1">
                    EMAIL INQUIRIES
                  </span>
                  <a
                    href={`mailto:${contact.email}`}
                    className="font-serif text-sm sm:text-lg text-[#fcf9f4] hover:text-[#dfc5a6] transition-colors leading-snug block"
                  >
                    {contact.email}
                  </a>
                  <p className="text-[#a4917e] text-[11px] sm:text-xs font-light mt-1">
                    Direct inquiries answered daily.
                  </p>
                </div>
              </div>
            </div>

            {/* 4. Opening Hours Card */}
            <div className="bg-[#160f0b]/95 border border-[#8d735b]/45 hover:border-[#dfc5a6] rounded-2xl p-4 sm:p-6 transition-all duration-300 shadow-xl group">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#251811] border border-[#8d735b]/50 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                  <ClockIcon className="w-5 h-5 text-[#dfc5a6]" />
                </div>
                <div className="flex-1">
                  <span className="text-[10px] sm:text-[11px] uppercase tracking-wider text-[#dfc5a6] font-medium block mb-1">
                    OPENING HOURS
                  </span>
                  {contact.openingHours.map((h, idx) => (
                    <div key={idx} className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm mt-1">
                      <span className="text-[#fcf9f4] font-medium">{h.days}:</span>
                      <span className="text-[#dfc5a6] font-light">{h.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* ==================== LOCATION MAP SECTION ==================== */}
        <div className="relative w-full rounded-2xl sm:rounded-[36px] overflow-hidden border border-[#8d735b]/50 shadow-2xl bg-[#140e0b]">
          {/* Top Bar for Map */}
          <div className="bg-[#1a120d] border-b border-[#8d735b]/30 px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-2">
              <MapPinIcon className="w-4 h-4 text-[#dfc5a6]" />
              <span className="font-serif text-sm sm:text-lg text-[#fcf9f4]">
                Royal Park Spa Sanctuary • Deira, Dubai
              </span>
            </div>

            <a
              href={contact.address.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#8d735b]/70 hover:border-[#dfc5a6] text-[#dfc5a6] hover:text-white rounded-full px-3.5 py-1 text-xs font-medium transition-colors"
            >
              Open in Google Maps ↗
            </a>
          </div>

          {/* Interactive Google Map Iframe */}
          <div className="relative w-full h-[280px] sm:h-[360px] md:h-[440px]">
            <iframe
              title="Royal Park Spa Deira Dubai Map"
              src={contact.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, filter: "contrast(1.05) opacity(0.92)" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
