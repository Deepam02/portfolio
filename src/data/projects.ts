export interface Project {
  title: string;
  description: string;
  tech: string[];
  gradient: string;
  githubUrl?: string;
  demoUrl?: string;
}

export const projects: Project[] = [
  {
    title: "Raksha — Behavioral Biometrics Banking Security",
    description: "Behavioral biometrics authentication system achieving ~95% accuracy with low false positives, integrated with a Flutter banking app and deployed on AWS.",
    tech: ["Flutter", "Python", "TensorFlow", "AWS", "Firebase"],
    gradient: "linear-gradient(135deg, hsl(200 90% 50%), hsl(220 80% 60%))",
    githubUrl: "https://github.com/Deepam02/RakshaChakra",
  },
  {
    title: "Go Multi-Microservices Backend",
    description: "E-commerce backend with modular microservices, using gRPC for fast interservice communication and GraphQL gateway, powered by PostgreSQL and Elasticsearch, containerized with Docker.",
    tech: ["Go", "gRPC", "GraphQL", "PostgreSQL", "Elasticsearch", "Docker"],
    gradient: "linear-gradient(135deg, hsl(160 70% 50%), hsl(180 70% 50%))",
    githubUrl: "https://github.com/Deepam02/go-grpc-graphql-micro",
  },
  {
    title: "File Vault",
    description: "Enterprise-grade secure file storage with authentication, role-based access, SHA-256 deduplication, analytics dashboards, multi-file upload/download, and expiring share links. Backend in Go + GraphQL, frontend in React + TypeScript.",
    tech: ["Go", "GraphQL", "PostgreSQL", "React", "TypeScript", "Tailwind", "ShadCN UI", "Docker Compose"],
    gradient: "linear-gradient(135deg, hsl(220 80% 60%), hsl(250 80% 60%))",
    demoUrl: "https://vit-2026-capstone-internship-hiring-one.vercel.app/",
  },
  {
    title: "Real Estate Website",
    description: "Responsive property listing platform with 500+ listings, optimized frontend performance and backend APIs secured with role-based access. Data handled via Prisma ORM and React Query for fast and reliable user experience.",
    tech: ["React", "Node.js", "MongoDB", "Prisma", "React Query"],
    gradient: "linear-gradient(135deg, hsl(30 90% 60%), hsl(50 90% 55%))",
    githubUrl: "https://github.com/Deepam02/Real-Estate-Website",
    demoUrl: "https://real-estate-website-five-green.vercel.app/",
  },
];
