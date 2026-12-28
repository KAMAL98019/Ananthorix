"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { whatsAppHref } from "../../content/contact";
import { cx } from "../ui/cx";

// Floating WhatsApp chat link, bottom right on every page except the project form, where it would cover fields.
// The opening message names the topic of the page, so the team knows what the visitor was reading.
const TOPICS: [prefix: string, topic: string][] = [
  ["/industries/poultry-software", "poultry farm software"],
  ["/services/crm-development", "CRM software"],
  ["/services/erp-software-development", "ERP software"],
  ["/seo-services", "SEO services"],
  ["/ai-agents", "AI agents"],
  ["/pricing", "pricing"],
];

// These pages have the floating currency bar at the bottom, so the button sits above it on small screens.
const HAS_CURRENCY_BAR = ["/pricing", "/seo-services"];

export default function WhatsAppButton() {
  const pathname = usePathname();
  if (pathname.startsWith("/start-a-project")) return null;

  const topic = TOPICS.find(([prefix]) => pathname.startsWith(prefix))?.[1];

  const trackClick = () => {
    const { gtag } = window as Window & { gtag?: (...args: unknown[]) => void };
    gtag?.("event", "whatsapp_click", { page_path: pathname });
  };

  return (
    <a
      href={whatsAppHref(topic)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={trackClick}
      aria-label="Chat on WhatsApp (opens in a new tab)"
      className={cx(
        "fixed right-4 z-40 inline-flex size-12 items-center justify-center gap-2 rounded-full bg-[#0b7a5e] text-small font-semibold text-white shadow-floating transition-colors hover:bg-[#096650] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:right-6 sm:w-auto sm:px-4",
        HAS_CURRENCY_BAR.includes(pathname) ? "bottom-20 lg:bottom-5" : "bottom-5",
      )}
    >
      <MessageCircle aria-hidden="true" className="size-6 sm:size-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
