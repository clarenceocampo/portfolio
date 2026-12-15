"use client";

import type { CSSProperties, MouseEvent } from "react";
import { ActionLink } from "@/components/ui/button";

interface GetInTouchLinkProps {
  className?: string;
  style?: CSSProperties;
}

export function GetInTouchLink({ className, style }: GetInTouchLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      window.location.pathname !== "/"
    ) {
      return;
    }

    const contactSection = document.getElementById("contact");
    if (!contactSection) return;

    event.preventDefault();
    window.history.replaceState(window.history.state, "", "/#contact");
    contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <ActionLink
      href="/#contact"
      variant="secondary"
      className={className}
      style={style}
      onClick={handleClick}
    >
      Get in touch
    </ActionLink>
  );
}