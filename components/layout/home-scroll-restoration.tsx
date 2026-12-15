"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import {
  clearHomeScrollPosition,
  consumeHomeScrollRestore,
} from "@/lib/home-scroll-restoration";

export function HomeScrollRestoration() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    if (pathname === "/") {
      const position = consumeHomeScrollRestore();
      if (position !== null) {
        window.scrollTo({ top: position, left: 0, behavior: "instant" });
      }
      return;
    }

    if (!pathname.startsWith("/projects")) {
      clearHomeScrollPosition();
    }
  }, [pathname]);

  return null;
}