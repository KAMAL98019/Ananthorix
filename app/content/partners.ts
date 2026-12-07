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
      "SSS Furniture is an e-commerce furniture business from Salem, selling teak furniture, sofas, mattresses and home furnishing online at sssfurniture.co.in. Anantorix is their full IT partner: we built and run the online store, the admin behind it and the order and stock system, and we look after the servers it all runs on.",
    systems: [
      {
        title: "Online store",
        body: "The e-commerce website where customers browse and buy.",
        items: ["Product catalogue, rooms and collections", "Cart, online payment and cash on delivery", "Delivery slot booking and installation", "Returns, reviews and GST invoices"],
      },
      {
        title: "Store admin",
        body: "Where the team manages the store and online orders.",
        items: ["Orders and payments", "Delivery slots and installation jobs", "Returns, inspection and refunds", "Products, prices, reviews and site content"],
      },
      {
        title: "Orders and stock",
        body: "Everything between an online order and the customer's door.",
        items: ["Inventory and finished stock", "Dispatch, delivery and installation", "Customer updates on WhatsApp", "Sales and stock reports"],
      },
      {
        title: "Hosting and support",
        body: "The servers and the ongoing care behind all three.",
        items: ["Servers, HTTPS and domains", "Backups and monitoring", "Updates and new features", "One team to call when something needs fixing"],
      },
    ],
  },
];
