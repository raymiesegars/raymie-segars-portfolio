"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StarsCanvas from "@/components/StarBackground";

const GIFT_PATHS = new Set(["/yeshibluechristmas", "/pemaspicyrice"]);

export default function SiteChrome({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isGiftPage = GIFT_PATHS.has(pathname);

  if (isGiftPage) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen flex-col justify-between p-1">
      <Navbar />
      <main className="mx-auto px-3 py-10 ">
        <StarsCanvas />
        {children}
      </main>
      <Footer />
    </div>
  );
}
