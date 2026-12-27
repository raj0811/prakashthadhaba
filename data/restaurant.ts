// Verified details for the Mumbai restaurant only (see data/sources.ts). Edit here.
export const restaurant = {
  name: "Pratap The Dhaba",
  googleName: "Pratap's The Dhaba",
  tagline: "Simply Punjabi",
  address: {
    street: "B26, Industrial Road 1, Veera Desai Road, near Mahaavir Ratan",
    locality: "Andheri West",
    city: "Mumbai",
    region: "Maharashtra",
    postalCode: "400053",
  },
  geo: { lat: 19.1401546, lng: 72.8333465 },
  phone: "+919029072323",
  phoneDisplay: "+91 90290 72323",
  instagram: "https://www.instagram.com/pratapsthedhaba/",
  instagramHandle: "@pratapsthedhaba",
  mapsUrl: "https://maps.app.goo.gl/fLGZPM3m4x2htDpF7",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=19.1401546,72.8333465",
  // Same every day, from the Google Business listing.
  hours: [
    { label: "Lunch", display: "12 noon to 4 pm", opens: "12:00", closes: "16:00" },
    { label: "Dinner", display: "7 pm to 1 am", opens: "19:00", closes: "01:00" },
  ],
  orderTypes: { delivery: true, pickup: true },
  // Drop the owner's original logo in public/logo/ and set e.g. "/logo/logo.png".
  logoSrc: "",
};

export const fullAddress = (() => {
  const a = restaurant.address;
  return `${a.street}, ${a.locality}, ${a.city} ${a.postalCode}`;
})();

export const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
export const priceNote =
  "Prices as listed on Swiggy in December 2026. Dine-in and direct-order prices may differ; the restaurant confirms your final bill.";
