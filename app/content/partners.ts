// Business partners: clients for whom Anantorix is the ongoing IT partner, not a one-off build.
// Facts come from the systems we built and run. No metrics, results or testimonials are stated.

export type PartnerSystem = { title: string; body: string; items: string[] };

export type BusinessPartner = {
  id: string;
  name: string;
  location: string;
  url: string;
  urlLabel: string;
  logo: { src: string; alt: string; width: number; height: number };
  summary: string;
  systems: PartnerSystem[];
};

export const businessPartners: BusinessPartner[] = [
  {
    id: "sss-furniture",
    name: "SSS Furniture",
    location: "Salem, Tamil Nadu",
    url: "https://sssfurniture.co.in/",
    urlLabel: "sssfurniture.co.in",
    logo: { src: "/images/clients/sss-furniture.png", alt: "SSS Furniture logo", width: 505, height: 180 },
    summary:
      "SSS Furniture makes and sells teak furniture, sofas and home furnishing from Salem. Anantorix is their full IT partner: we built and run the online store, the store admin and the workshop operations system, and we look after the servers they run on.",
    systems: [
      {
        title: "Online store",
        body: "The customer-facing website at sssfurniture.co.in.",
        items: ["Product catalogue, rooms and collections", "Cart, online payment and cash on delivery", "Delivery slot booking and installation", "Returns, reviews and GST invoices"],
      },
      {
        title: "Store admin",
        body: "Where the team runs online orders day to day.",
        items: ["Orders and payments", "Delivery slots and installation jobs", "Returns, inspection and refunds", "Review moderation and site content"],
      },
      {
        title: "Workshop operations",
        body: "The internal system for the showroom and workshop.",
        items: ["Orders from quote to dispatch", "Carpenter work, quality check and finished stock", "Inventory, suppliers and expenses", "Weekly labour, reports and WhatsApp updates"],
      },
      {
        title: "Hosting and support",
        body: "The servers and the ongoing care behind all three.",
        items: ["Servers, HTTPS and domains", "Backups and monitoring", "Updates and new features", "One team to call when something needs fixing"],
      },
    ],
  },
];
