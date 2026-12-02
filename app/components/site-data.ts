export const company = {
  name: "SM Processing Mills",
  tagline: "Weaving trust, one thread at a time.",
  phone: "03127009578",
  phoneHref: "tel:+923127009578",
  whatsapp: "+923127009578",
  whatsappHref:
    "https://wa.me/923127009578?text=" +
    encodeURIComponent("Hello SM Processing Mills, I would like to discuss a fabric enquiry."),
  email: "info.smprocessingmills@gmail.com",
  city: "Faisalabad, Pakistan",
  address:
    "Punjab Industrial Estate, Nalka Kohala, Sargodha Road, Punjab Small Industries Corporation, Faisalabad, 38000, Pakistan.",
};

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const nav: NavItem[] = [
  { label: "Home", href: "#home" },
  {
    label: "About Us",
    href: "#about",
    children: [
      { label: "Who We Are", href: "#about" },
      { label: "Why Choose Us", href: "#why-us" },
      { label: "Leadership", href: "#leadership" },
      { label: "CEO's Message", href: "#ceo-message" },
    ],
  },
  {
    label: "Operations",
    href: "#operations",
    children: [
      { label: "Weaving", href: "#capabilities" },
      { label: "Processing", href: "#capabilities" },
      { label: "Stitching", href: "#capabilities" },
      { label: "Our Commitment", href: "#commitment" },
    ],
  },
  {
    label: "Products",
    href: "#products",
    children: [
      { label: "Woven Fabrics", href: "#products" },
      { label: "Home Textiles", href: "#products" },
    ],
  },
  { label: "Our Process", href: "#process" },
  { label: "Contact Us", href: "#contact" },
];

export const images = {
  weaving: "/images/weaving-looms.jpg",
  cotton: "/images/cotton-blowroom.jpg",
  hall: "/images/production-hall.jpg",
  fabrics: "/images/fabric-finishing.jpg",
  needleLooms: "/images/needle-looms.jpg",
  stitching: "/images/stitching-floor.jpg",
};
