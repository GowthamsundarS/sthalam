"use client";

import { useLenis } from "@/hooks/useLenis";

export function SmoothScroll() {
  useLenis(0.1);
  return null;
}
