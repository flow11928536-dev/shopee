"use client";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
// The en./es. subdomains serve clean paths (/, /melhores-roupeiros) via
// middleware rewrite, so pathname alone does not reveal the intl site
// after hydration. Check the hostname too: SSG renders these pages under
// /en|/es (hidden), and the client on en./es. host must stay hidden.
export function isIntlSite(pathname: string | null): boolean {
  if (pathname?.startsWith("/en") || pathname?.startsWith("/es")) return true;
  if (typeof window !== "undefined") {
    const h = window.location.hostname;
    if (h.startsWith("en.") || h.startsWith("es.")) return true;
  }
  return false;
}
export default function HideOnEnglish({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (isIntlSite(pathname)) return null;
  return <>{children}</>;
}
