import type { Metadata } from "next";
import CartProvider from "../components/CartContext";
import Toast from "../components/Toast";
import "./globals.css";

export const metadata: Metadata = {
  title: "zeppoli bakers",
  description: "Premium D2C Store",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/logo.png" />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700&display=swap" />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&display=swap" />
        <script dangerouslySetInnerHTML={{ __html: "try{if(location.search.indexOf('screenshot=1')>-1){var s=document.createElement('style');s.textContent='*{animation:none!important;transition:none!important}.will-reveal,.is-hidden,[class*=reveal],[class*=fade]{opacity:1!important;transform:none!important;visibility:visible!important}';document.head.appendChild(s);}}catch(e){}" }} />
      </head>
      <body>
        <CartProvider>
          <Toast />
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
