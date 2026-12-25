import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { Footer } from "@/components/layout/Footer";

export default function BrandLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Header />
      <div className="shell">
        <Sidebar />
        <main id="main" tabIndex={-1}>
          {children}
          <Footer />
        </main>
      </div>
    </>
  );
}
