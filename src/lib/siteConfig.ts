export const siteConfig = {
  name: "CheckYourPremium",
  tagline: "Compare. Save. Insure.",
  description:
    "Compare health, car, term life, and investment insurance plans from 20+ top insurers. Get the best premium rates in minutes.",
  url: "https://checkyourpremium.com",
  ogImage: "/og-default.jpg",
  logoPath: "/CYP_logo.png",
  phone: "0755-4932378",
  phoneDisplay: "0755-4932378",
  whatsapp: "918989697040",
  email: "support@checkyourpremium.com",
  address: "B3/501, Ruchi Lifescapes, Bhopal – 462 047",
  irdaiReg: "IRDAI/INT/WBA/54/2019",
  irdaiCertPath: "/certificate/CoR 2025_IRDAI Certificate.pdf",
  social: {
    facebook: "https://www.facebook.com/checkyourpremium/",
    instagram: "https://www.instagram.com/checkyourpremium/",
  },
  disclaimer: "",
  nav: [
    { label: "Health Insurance", href: "/health-insurance" },
    { label: "Car Insurance", href: "/car-insurance" },
    { label: "Term Insurance", href: "/term-insurance" },
    { label: "Investment Plans", href: "/investment" },
    { label: "Calculators", href: "/calculators" },
  ],
  footerLinks: {
    products: [
      { label: "Health Insurance", href: "/health-insurance" },
      { label: "Car Insurance", href: "/car-insurance" },
      { label: "Term Life Insurance", href: "/term-insurance" },
      { label: "Investment Plans", href: "/investment" },
    ],
    company: [
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Careers", href: "/careers" },
    ],
    calculators: [
      { label: "SIP Calculator", href: "/calculators/sip" },
      { label: "BMI Calculator", href: "/calculators/bmi" },
      { label: "Income Tax Calculator", href: "/calculators/income-tax" },
      { label: "Term Premium Calculator", href: "/calculators/term-premium" },
      { label: "NPS Calculator", href: "/calculators/nps" },
      { label: "Human Life Value", href: "/calculators/human-life-value" },
    ],
    resources: [
      { label: "Insurance Guides", href: "/guides" },
      { label: "All Calculators", href: "/calculators" },
      { label: "Claim Support", href: "/claims" },
      { label: "FAQs", href: "/faqs" },
    ],
    legal: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
      { label: "Disclaimer", href: "/disclaimer" },
      { label: "Grievance Redressal", href: "/grievance" },
    ],
  },
} as const;

export type NavItem = (typeof siteConfig.nav)[number];
