
export interface Point {
  id: number;
  title: string;
  description: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  points: Point[];
  linkText: string;
}

const servicesData: Service[] = [
  {
    id: 1,
    title: "Branding and Identity Design",
    description:
      "Our creative design team focused on building strong brand recognition.",
  points: [
      { id: 1, title: "Responsive websites", description: "Mobile-friendly websites that work on all devices." },
      { id: 2, title: "CMS solutions", description: "Manage content easily with modern CMS platforms." },
      { id: 3, title: "eCommerce platforms", description: "Build scalable online stores with secure checkout." },
      { id: 4, title: "Landing pages", description: "Design high-converting landing pages for campaigns." },
    ],    linkText: "Read More",
  },
  {
    id: 2,
    title: "Website Design and Development",
    description:
      "Custom websites designed to boost performance, user experience and branding.",
  points: [
      { id: 1, title: "Responsive websites", description: "Mobile-friendly websites that work on all devices." },
      { id: 2, title: "CMS solutions", description: "Manage content easily with modern CMS platforms." },
      { id: 3, title: "eCommerce platforms", description: "Build scalable online stores with secure checkout." },
      { id: 4, title: "Landing pages", description: "Design high-converting landing pages for campaigns." },
    ],    linkText: "Read More",
  },
  {
    id: 3,
    title: "Advertising and Marketing Campaigns",
    description:
      "Our marketing strategies that boost engagement and bring measurable growth.",
  points: [
      { id: 1, title: "Responsive websites", description: "Mobile-friendly websites that work on all devices." },
      { id: 2, title: "CMS solutions", description: "Manage content easily with modern CMS platforms." },
      { id: 3, title: "eCommerce platforms", description: "Build scalable online stores with secure checkout." },
      { id: 4, title: "Landing pages", description: "Design high-converting landing pages for campaigns." },
    ],    linkText: "Read More",
  },
  {
    id: 4,
    title: "Creative Consulting Concept Development",
    description:
      "Consulting services to brainstorm, plan, and implement creative solutions.",
  points: [
      { id: 1, title: "Responsive websites", description: "Mobile-friendly websites that work on all devices." },
      { id: 2, title: "CMS solutions", description: "Manage content easily with modern CMS platforms." },
      { id: 3, title: "eCommerce platforms", description: "Build scalable online stores with secure checkout." },
      { id: 4, title: "Landing pages", description: "Design high-converting landing pages for campaigns." },
    ],    linkText: "Read More",
  },
];

export default servicesData;
