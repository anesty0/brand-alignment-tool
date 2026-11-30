/**
 * Participants shown on the homepage ("С кем вы проведёте эти пять дней"), as supplied by the
 * client. No names or photos on purpose: country, role and industry only.
 */
export type Participant = {
  countryRu: string;
  countryEn: string;
  role: string;
  industry: string;
};

export const participants: Participant[] = [
  { countryRu: "Кипр", countryEn: "Cyprus", role: "Founder & CEO", industry: "FinTech / Finance" },
  { countryRu: "Австрия", countryEn: "Austria", role: "Founder", industry: "Travel / Hospitality" },
  {
    countryRu: "Австрия",
    countryEn: "Austria",
    role: "Managing Partner",
    industry: "Tourism / Destination Management",
  },
  { countryRu: "Германия", countryEn: "Germany", role: "CEO", industry: "B2B SaaS / Technology" },
  {
    countryRu: "Швейцария",
    countryEn: "Switzerland",
    role: "Partner",
    industry: "Investments / Wealth Management",
  },
  {
    countryRu: "Чехия",
    countryEn: "Czech Republic",
    role: "Founder",
    industry: "E-commerce / Retail",
  },
  {
    countryRu: "Испания",
    countryEn: "Spain",
    role: "Co-Founder",
    industry: "Real Estate / Investments",
  },
  {
    countryRu: "Нидерланды",
    countryEn: "Netherlands",
    role: "Managing Director",
    industry: "Consulting / Professional Services",
  },
];
