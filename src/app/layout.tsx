import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

export const metadata: Metadata = {
  title: "RealtyAvatar.ai — Turn Your Listings Into Conversations",
  description: "An AI-powered widget that lives on your real estate website and converts visitors into qualified buyers instantly.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script id="fade-observer" strategy="afterInteractive">{`
          const observer = new IntersectionObserver((entries) => {
            entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
          }, { threshold: 0.1 });
          document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
        `}</Script>
      </body>
    </html>
  );
}
