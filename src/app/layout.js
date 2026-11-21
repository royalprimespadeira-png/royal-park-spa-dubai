import "./globals.css";
import Footer from "@/components/Footer";
import OfferPopup from "@/components/OfferPopup";
import FloatingActions from "@/components/FloatingActions";

export const metadata = {
  title: "Royal Park Spa | Luxury Spa in Deira Dubai",
  description: "Relax your body. Refresh your mind. Luxury Spa in Deira Dubai.",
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
      </body>
    </html>
  );
}
