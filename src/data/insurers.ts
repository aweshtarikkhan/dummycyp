import type { Insurer } from "@/types";

export const insurers: Insurer[] = [
  { id: "hdfc-ergo", name: "HDFC ERGO", slug: "hdfc-ergo", logoPath: "/logos/ergo.jpg", claimSettlementRatio: 98.1, establishedYear: 2002, tagline: "Sar Utha Ke Jiyo" },
  { id: "star-health", name: "Star Health", slug: "star-health", logoPath: "/logos/star%20health.jpeg", claimSettlementRatio: 99.1, establishedYear: 2006, tagline: "Health Insurance Specialist" },
  { id: "icici-prudential", name: "ICICI Prudential", slug: "icici-prudential", logoPath: "/logos/icici%20prudential.png", claimSettlementRatio: 97.5, establishedYear: 2001, tagline: "Nibhate Hain" },
  { id: "niva-bupa", name: "Niva Bupa", slug: "niva-bupa", logoPath: "/logos/NIVA%20Bupa.png", claimSettlementRatio: 91.5, establishedYear: 2008, tagline: "Go Niva" },
  { id: "manipal-cigna", name: "Manipal Cigna", slug: "manipal-cigna", logoPath: "/logos/Manipal%20Cigna.png", claimSettlementRatio: 98.0, establishedYear: 2001, tagline: "Health Hai Toh Life Hai" },
  { id: "care-health", name: "Digit", slug: "care-health", logoPath: "/logos/digit.png", claimSettlementRatio: 95.2, establishedYear: 2017, tagline: "Simplifying Insurance" },
  { id: "tata-aig", name: "Tata AIG", slug: "tata-aig", logoPath: "/logos/TATA%20AIG%20General.png", claimSettlementRatio: 96.4, establishedYear: 2001, tagline: "Covers More, Costs Less" },
  { id: "max-life", name: "Bandhan Life", slug: "max-life", logoPath: "/logos/bandhan%20life.jpeg", claimSettlementRatio: 99.51, establishedYear: 2000, tagline: "Aapki Khushi, Hamari Zimmedari" },
  { id: "hdfc-life", name: "IndiaFirst Life", slug: "hdfc-life", logoPath: "/logos/indiafirst-color.png", claimSettlementRatio: 99.4, establishedYear: 2009, tagline: "Because Life is Beautiful" },
  { id: "lic", name: "Zuno General", slug: "lic", logoPath: "/logos/Zuno-General-Insurance-Logo-Vector.jpg", claimSettlementRatio: 98.7, establishedYear: 2016, tagline: "Make it Simple" },
  { id: "sbi-life", name: "SBI General", slug: "sbi-life", logoPath: "/logos/sbig.jpg", claimSettlementRatio: 97.3, establishedYear: 2001, tagline: "Suraksha Aur Bharosa Dono" },
  { id: "kotak-life", name: "Universal Sompo", slug: "kotak-life", logoPath: "/logos/universal.jpg", claimSettlementRatio: 98.8, establishedYear: 2007, tagline: "Surakshit Parivar" },
  { id: "bajaj-allianz", name: "Bajaj Allianz", slug: "bajaj-allianz", logoPath: "/logos/Bajaj-Allianz.png", claimSettlementRatio: 98.4, establishedYear: 2001, tagline: "Caringly Yours" },
  { id: "icici-lombard", name: "ICICI Lombard", slug: "icici-lombard", logoPath: "/logos/icici%20lamboard.jpg", claimSettlementRatio: 97.9, establishedYear: 2001, tagline: "Nibhaye Vaade" },
];

export function getInsurer(id: string): Insurer | undefined {
  return insurers.find((i) => i.id === id);
}
