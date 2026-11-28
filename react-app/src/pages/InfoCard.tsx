import type { InfoCardProps } from "../../../components/cards/react/info-card";
import {
  GlobeIcon,
  KeyIcon,
  LayoutIcon,
  MailIcon,
  PhoneIcon,
  TargetIcon,
} from "../../../components/icons/react/node-icons";
import { AppInfoCard, AppInfoCardGrid } from "../components/app_info-card";

const peopleCards: InfoCardProps[] = [
  {
    title: "Leslie Alexander",
    subtitle: "Almeida Retail",
    initials: "LA",
    score: "72",
    scoreAccent: "warning",
    tags: [
      { label: "Website widget", icon: <LayoutIcon /> },
      { label: "Greece", icon: <GlobeIcon /> },
    ],
    details: [
      { label: "leslie@almeidaretail.com", icon: <MailIcon /> },
      { label: "+30 210 555 0101", icon: <PhoneIcon /> },
    ],
    footer: { name: "Ellie Thompson", initials: "ET", time: "12 min ago" },
  },
  {
    title: "Michael Chen",
    subtitle: "Northwind Logistics",
    initials: "MC",
    score: "85",
    scoreAccent: "success",
    tags: [
      { label: "Enterprise", icon: <LayoutIcon /> },
      { label: "Singapore", icon: <GlobeIcon /> },
    ],
    details: [
      { label: "michael.chen@northwind.io", icon: <MailIcon /> },
      { label: "+65 6123 4567", icon: <PhoneIcon /> },
    ],
    footer: { name: "Sara Ortiz", initials: "SO", time: "1 h ago" },
  },
  {
    title: "Priya Raman",
    subtitle: "Lumen Health",
    initials: "PR",
    score: "38",
    scoreAccent: "error",
    tags: [
      { label: "Partner", icon: <LayoutIcon /> },
      { label: "India", icon: <GlobeIcon /> },
    ],
    details: [
      { label: "priya@lumenhealth.org", icon: <MailIcon /> },
      { label: "+91 98200 11223", icon: <PhoneIcon /> },
    ],
    footer: { name: "Jonas Berg", initials: "JB", time: "3 days ago" },
  },
];

const productCards: InfoCardProps[] = [
  {
    title: "Aero Wireless Headphones",
    subtitle: "Audio · Lumen Labs",
    initials: "AW",
    shape: "square",
    score: "4.8",
    scoreAccent: "success",
    tags: [
      { label: "In stock", icon: <TargetIcon /> },
      { label: "Ships in 2 days", icon: <LayoutIcon /> },
    ],
    details: [
      { label: "$129.00", icon: <TargetIcon /> },
      { label: "SKU AX-204-BK", icon: <KeyIcon /> },
    ],
    footer: { name: "Ops team", initials: "OT", time: "3 h ago" },
  },
  {
    title: "Nimbus Desk Lamp",
    subtitle: "Home · Northwind",
    initials: "NL",
    shape: "square",
    score: "91",
    scoreAccent: "primary",
    tags: [
      { label: "Low stock", icon: <TargetIcon /> },
      { label: "Made in Portugal", icon: <GlobeIcon /> },
    ],
    details: [
      { label: "$64.50", icon: <TargetIcon /> },
      { label: "SKU NB-118-WH", icon: <KeyIcon /> },
    ],
    footer: { name: "Sara Ortiz", initials: "SO", time: "45 min ago" },
  },
  {
    title: "Ridge Trail Backpack",
    subtitle: "Outdoor · Almeida Goods",
    initials: "RB",
    shape: "square",
    score: "67",
    scoreAccent: "secondary",
    tags: [
      { label: "Pre-order", icon: <TargetIcon /> },
      { label: "Ships in 3 weeks", icon: <LayoutIcon /> },
    ],
    details: [
      { label: "$189.00", icon: <TargetIcon /> },
      { label: "SKU RT-330-OL", icon: <KeyIcon /> },
    ],
    footer: { name: "Jonas Berg", initials: "JB", time: "1 day ago" },
  },
];

function Section({ label, cards }: { label: string; cards: InfoCardProps[] }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-xs font-semibold tracking-widest text-muted uppercase">
        {label}
      </h2>
      <AppInfoCardGrid>
        {cards.map((card) => (
          <AppInfoCard key={card.title} {...card} />
        ))}
      </AppInfoCardGrid>
    </section>
  );
}

export function InfoCardPage() {
  return (
    <main className="flex flex-col gap-10 p-10">
      <header className="flex flex-col gap-1">
        <p className="text-sm text-muted">Home /</p>
        <h1 className="text-4xl font-light">Info Card</h1>
        <p className="text-sm text-muted">
          Info cards for people and products with avatar, score, tags, contact details and footer activity.
        </p>
      </header>

      <Section label="People" cards={peopleCards} />
      <Section label="Products" cards={productCards} />
    </main>
  );
}
