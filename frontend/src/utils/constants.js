export const categories = [
  "All",
  "Gold",
  "Silver",
  "Diamond",
  "Bridal",
  "Platinum",
  "Gemstone",
  "Antique",
  "Custom",
];

export const availabilityOptions = ["All", "Available", "Booked", "Sold Out"];

export const bookingStatuses = ["Booked", "Sold", "Delivered", "Cancelled"];

export const jewelleryTypes = [
  {
    label: "Rings",
    query: "ring",
    description: "Engagement, daily wear, and occasion rings",
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80",
  },
  {
    label: "Earrings",
    query: "earring",
    description: "Studs, hoops, danglers, and bridal earrings",
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80",
  },
  {
    label: "Necklaces",
    query: "necklace",
    description: "Statement necklaces and ceremonial sets",
    image:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=80",
  },
  {
    label: "Bangles",
    query: "bangle",
    description: "Traditional bangles with festive shine",
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=80",
  },
  {
    label: "Pendants",
    query: "pendant",
    description: "Minimal everyday pendants and custom pieces",
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80",
  },
  {
    label: "Bridal",
    category: "Bridal",
    description: "Wedding-ready sets and heirloom styling",
    image:
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=900&q=80",
  },
  {
    label: "Daily Wear",
    query: "daily",
    description: "Lightweight everyday sparkle",
    image:
      "https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=900&q=80",
  },
];

export const footerGroups = [
  {
    title: "Shop Jewellery",
    links: [
      { label: "Gold Collection", to: "/catalogue?category=Gold" },
      { label: "Diamond Collection", to: "/catalogue?category=Diamond" },
      { label: "Bridal Jewellery", to: "/catalogue?category=Bridal" },
      { label: "Gemstone Pieces", to: "/catalogue?category=Gemstone" },
    ],
  },
  {
    title: "Customer Care",
    links: [
      { label: "My Bookings", to: "/my-bookings" },
      { label: "Favourites", to: "/favourites" },
      { label: "Shared Login", to: "/login" },
      { label: "Catalogue", to: "/catalogue" },
    ],
  },
  {
    title: "For The Team",
    links: [
      { label: "Admin Login", to: "/login?mode=admin" },
      { label: "Dashboard", to: "/admin/dashboard" },
      { label: "Inventory", to: "/admin/products" },
      { label: "Workflow", to: "/admin/bookings" },
    ],
  },
];

export const adminNavItems = [
  { label: "Dashboard", path: "/admin/dashboard" },
  { label: "Products", path: "/admin/products" },
  { label: "Bookings", path: "/admin/bookings" },
];
