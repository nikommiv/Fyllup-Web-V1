"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/components/layout/header-footer";

/** Renders global marketing header everywhere except `/partner` (B2B has its own nav). */
export function SiteHeader() {
  const pathname = usePathname();
  if (pathname?.startsWith("/partner")) return null;
  return <Header />;
}
