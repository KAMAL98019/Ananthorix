"use client";

import { useEffect } from "react";
import { contactEventFor, trackContactClick } from "../../lib/analytics";

// Counts taps on any phone, WhatsApp or email link, wherever it appears on the site. Renders nothing.
export default function ContactClickTracking() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      const name = link && contactEventFor(link.getAttribute("href") ?? "");
      if (name) trackContactClick(name);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
