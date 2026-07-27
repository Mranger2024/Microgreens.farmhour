"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Header from "./Header";
import Footer from "./Footer";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Hide global layout header/footer on admin and delivery pages
  const isDashboard = pathname.startsWith("/admin") || pathname.startsWith("/delivery");

  return (
    <>
      {!isDashboard && <Header />}
      <main className="flex-grow">{children}</main>
      {!isDashboard && <Footer />}
    </>
  );
}
