// Navigation Links ka centralized data
export const NAV_LINKS = {
  mainPages: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Properties", href: "/properties" },
    { label: "Blog", href: "/blog" },
  ],
  cmsPages: [
    { label: "Properties Single", href: "/properties/[id]" },
    { label: "Blog Single", href: "/blog/[slug]" },
    { label: "Contact Us", href: "/contact" },
  ],
};

export const CONTACT_INFO = {
  phone: "(561) 570-5757",
  phoneHref: "tel:+15615705757",
  email: "ShilohEitaniRealtor@gmail.com",
  emailHref: "mailto:ShilohEitaniRealtor@gmail.com",
};

// ✅ "Solid Rock" removed — ab actual brand name
export const BRAND = {
  name: "Shiloh Eitani",
  nameLight: "Properties",
};

// ✅ Brokerage affiliation (navbar + contact page + footer use karenge)
export const BROKERAGE = {
  name: "Realsperity Inc.",
  location: "Coral Springs, FL",
  license: "1050324",
  role: "Sales Associate",
};