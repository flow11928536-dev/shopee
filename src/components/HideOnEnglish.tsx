"use client";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
export default function HideOnEnglish({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/en") || pathname?.startsWith("/es")) return null;
  return <>{children}</>;
}
