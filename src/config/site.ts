export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: string;
  label: string;
  href: string;
  placeholder?: boolean;
}

export const siteConfig = {
  name: "SN Digital",
  wordmark: "SN DIGITAL",
  tagline: "Your Growth, Our Strategy.",
  secondaryPositioning: "Growth Beyond Marketing.",
  eyebrowLocation: "STRATEGIC GROWTH PARTNER · AHMEDABAD, INDIA",
  positioning: "Premium Growth & Digital Transformation Agency",
  promise:
    "We become the strategic growth partner for ambitious businesses, building intelligent digital systems that generate demand, strengthen brand authority and accelerate business growth.",
  location: {
    city: "Ahmedabad",
    state: "Gujarat",
    country: "India",
    full: "Ahmedabad, Gujarat, India",
    serviceReach: "Serving ambitious enterprises across India and global markets.",
  },
  contact: {
    phoneDisplay: "+91 96010 15102",
    phoneHref: "tel:+919601015102",
    whatsappNumber: "919601015102",
    whatsappHref:
      "https://wa.me/919601015102?text=Hello%20SN%20Digital%2C%20I%20would%20like%20to%20discuss%20our%20business%20growth%20strategy.",
    email: "strategy@sndigital.in",
  },
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://sndigital.in",
  analytics: {
    gaId: process.env.NEXT_PUBLIC_GA_ID || "",
    gtmId: process.env.NEXT_PUBLIC_GTM_ID || "",
  },
  headerNav: [
    { label: "About", href: "/about" },
    { label: "Capabilities", href: "/capabilities" },
    { label: "Our Approach", href: "/approach" },
    { label: "Industries", href: "/industries" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Insights", href: "/insights" },
  ] satisfies NavItem[],
  footerNav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Capabilities", href: "/capabilities" },
    { label: "Our Approach", href: "/approach" },
    { label: "Industries", href: "/industries" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  socialLinks: [
    {
      platform: "LinkedIn",
      label: "LinkedIn",
      href: "https://www.linkedin.com",
      placeholder: true,
    },
    {
      platform: "X",
      label: "X (Twitter)",
      href: "https://x.com",
      placeholder: true,
    },
    {
      platform: "Instagram",
      label: "Instagram",
      href: "https://www.instagram.com",
      placeholder: true,
    },
  ] satisfies SocialLink[],
} as const;
