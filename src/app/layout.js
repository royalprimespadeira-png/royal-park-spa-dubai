import "./globals.css";
import Script from "next/script";
import Footer from "@/components/Footer";
import OfferPopup from "@/components/OfferPopup";
import FloatingActions from "@/components/FloatingActions";

export const metadata = {
  title: "Royal Park Spa | Luxury Spa in Deira",
  description: "Relax your body. Refresh your mind. Luxury Spa in Deira.",
  icons: {
    icon: "/images/icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#0e0907] text-[#f7f2ea]">
        {children}
        <OfferPopup />
        <FloatingActions />
        <Footer />
        <Script id="google-tracking-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag() { window.dataLayer.push(arguments); }
            gtag('js', new Date());

            gtag('event', 'conversion', {
              'send_to': 'AW-18593534762/NMxPCL_zkr8dEKqmi6JF',
              'value': 1.0,
              'currency': 'INR'
            });

            gtag('event', 'conversion', {
              'send_to': 'AW-18593534762/E-N0CLyDlL8dEKqmi6JF',
              'value': 1.0,
              'currency': 'INR'
            });
          `}
        </Script>
        <Script
          id="google-tag-manager"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-N479J7K4"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
