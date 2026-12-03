import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/context/store-context";
import { SiteHeader } from "@/components/store/site-header";
import { CartDrawer } from "@/components/store/cart-drawer";
import { ProductDetailModal } from "@/components/store/product-detail-modal";
import { CheckoutModal } from "@/components/store/checkout-modal";
import { ToastBanner } from "@/components/store/toast-banner";

export const metadata: Metadata = {
  title: "Maison Vael · Contemporary Fashion & Interactive Atelier Rail",
  description:
    "Explore the Maison Vael seasonal edit on an interactive 3D clothing rail. Shop heavyweight tees, Japanese oxford shirting, selvedge denim, silk dresses, and outerwear.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <head>
        <link
          rel="preload"
          as="image"
          href="https://reel-ref-try-the-look.vercel.app/assets/model-1-640.webp"
          fetchPriority="high"
        />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <StoreProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <CartDrawer />
          <ProductDetailModal />
          <CheckoutModal />
          <ToastBanner />
        </StoreProvider>
      </body>
    </html>
  );
}
