export interface Certification {
  title: string;
  issuer: string;
  year: string;
  color: string;
}

export const certifications: Certification[] = [
  {
    title: "Certified Ethical Hacker (CEH)",
    issuer: "EC-Council",
    year: "2024",
    color: "linear-gradient(135deg, hsl(0 90% 60%), hsl(20 90% 55%))",
  },
  {
    title: "Certified AppSec Practitioner (CAP)",
    issuer: "SecOps Group",
    year: "2025",
    color: "linear-gradient(135deg, hsl(200 90% 60%), hsl(220 80% 60%))",
  },
  {
    title: "Certified Network Security Practitioner (CNSP)",
    issuer: "SecOps Group",
    year: "2025",
    color: "linear-gradient(135deg, hsl(140 70% 60%), hsl(160 70% 55%))",
  },
  {
    title: "Blockchain Developer",
    issuer: "IBM Career Education Program",
    year: "2025",
    color: "linear-gradient(135deg, hsl(280 70% 60%), hsl(320 70% 60%))",
  },
  {
    title: "DevOps, Agile & Design Thinking",
    issuer: "IBM Career Education Program",
    year: "2025",
    color: "linear-gradient(135deg, hsl(30 80% 60%), hsl(50 80% 55%))",
  },
  {
    title: "DevOps Fundamentals",
    issuer: "IBM Career Education Program",
    year: "2025",
    color: "linear-gradient(135deg, hsl(210 80% 60%), hsl(230 80% 55%))",
  },
];
