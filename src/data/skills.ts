export interface Skill {
  name: string;
  level: number;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Backend",
    skills: [
      { name: "Go", level: 97 },
      { name: "gRPC", level: 94 },
      { name: "GraphQL", level: 92 },
      { name: "Java", level: 90 },
      { name: "Python", level: 88 },
    ],
  },
  {
    category: "Database",
    skills: [
      { name: "PostgreSQL", level: 95 },
      { name: "Redis", level: 93 },
      { name: "Elasticsearch", level: 90 },
      { name: "MongoDB", level: 88 },
    ],
  },
  {
    category: "Frontend",
    skills: [
      { name: "React.js", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Next.js", level: 88 },
      { name: "Flutter", level: 85 },
      { name: "ShadCN UI", level: 80 },
    ],
  },
  {
    category: "DevOps & Cloud",
    skills: [
      { name: "AWS", level: 94 },
      { name: "Docker", level: 92 },
      { name: "CI/CD", level: 80 },
      { name: "Kubernetes", level: 78 },
      { name: "Docker Compose", level: 82 },
    ],
  },
  {
    category: "AI/ML",
    skills: [
      { name: "TensorFlow", level: 85 },
      { name: "Computer Vision", level: 88 },
      { name: "PyTorch", level: 85 },
      { name: "Scikit-learn", level: 80 },
      { name: "Behavioral Biometrics", level: 80 },
    ],
  },
  {
    category: "Tools & Other",
    skills: [
      { name: "Git", level: 97 },
      { name: "Linux", level: 85 },
      { name: "Bash Scripting", level: 82 },
      { name: "Postman", level: 80 },
    ],
  },
];
