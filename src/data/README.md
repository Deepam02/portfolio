# Data Directory

This directory contains all the static data used throughout the application. Separating data from components makes the codebase more maintainable and easier to update.

## Structure

```
src/data/
├── index.ts              # Central export file for all data modules
├── about.ts              # About section content and features data
├── certifications.ts     # Certifications data
├── contact.ts            # Contact and social links data
├── hero.ts               # Hero section content (name, tagline, buttons)
├── opensource.ts         # Open source contributions data
├── projects.ts           # Projects portfolio data
└── skills.ts             # Skills and proficiency levels data
```

## Files Overview

### `hero.ts`
Contains the hero section content displayed on the landing page.
- **Type**: `HeroContent`
- **Fields**: `name`, `tagline`, `buttons` (primary and secondary)

### `about.ts`
Contains the about section content and features displayed in the About section.
- **Types**: `AboutContent`, `Feature[]`
- **Fields for AboutContent**: `heading`, `subtitle`, `paragraphs` (main and secondary)
- **Fields for Feature**: `icon`, `title`, `description`

### `certifications.ts`
Contains professional certifications and credentials.
- **Type**: `Certification[]`
- **Fields**: `title`, `issuer`, `year`, `color`

### `contact.ts`
Contains social media links and contact information.
- **Type**: `SocialLink[]`
- **Fields**: `icon`, `href`, `label`

### `opensource.ts`
Contains open source project contributions.
- **Type**: `OpenSourceContribution[]`
- **Fields**: `project`, `description`, `stats` (stars, prs, forks)

### `projects.ts`
Contains portfolio projects.
- **Type**: `Project[]`
- **Fields**: `title`, `description`, `tech`, `gradient`

### `skills.ts`
Contains technical skills organized by category.
- **Type**: `SkillCategory[]`
- **Fields**: `category`, `skills` (array of `{name, level}`)

## Usage

Import data in your components:

```typescript
// Import specific data
import { heroContent } from '@/data/hero';
import { aboutContent, features } from '@/data/about';
import { certifications } from '@/data/certifications';
import { projects } from '@/data/projects';

// Or import from the index file
import { heroContent, aboutContent, features, certifications, projects } from '@/data';
```

## Updating Data

To update the content on your website:

1. Navigate to the appropriate file in `src/data/`
2. Modify the data arrays or content objects
3. Save the file - changes will be reflected automatically

### Example: Updating Hero Content

```typescript
// In src/data/hero.ts
export const heroContent: HeroContent = {
  name: "Your Name",
  tagline: "Your Professional Title",
  buttons: {
    primary: {
      text: "View Work",
      href: "#projects",
    },
    secondary: {
      text: "Get in Touch",
      href: "#contact",
    },
  },
};
```

### Example: Updating About Content

```typescript
// In src/data/about.ts
export const aboutContent: AboutContent = {
  heading: "About Me",
  subtitle: "Your subtitle here",
  paragraphs: {
    main: "Your main introduction paragraph...",
    secondary: "Your secondary paragraph about your journey...",
  },
};
```

### Example: Adding a New Project

```typescript
// In src/data/projects.ts
export const projects: Project[] = [
  // ...existing projects
  {
    title: "Your New Project",
    description: "Description of your new project",
    tech: ["React", "Node.js", "PostgreSQL"],
    gradient: "linear-gradient(135deg, hsl(190 100% 50%), hsl(220 70% 60%))",
  },
];
```

### Example: Adding a New Skill

```typescript
// In src/data/skills.ts
export const skillCategories: SkillCategory[] = [
  {
    category: "Frontend",
    skills: [
      // ...existing skills
      { name: "Vue.js", level: 85 },
    ],
  },
  // ...other categories
];
```

## Type Safety

All data exports include TypeScript interfaces for type safety. This ensures:
- Consistent data structure
- Autocomplete support in your IDE
- Compile-time error checking
- Better developer experience

## Best Practices

1. **Keep data files focused**: Each file should represent a single domain (e.g., projects, skills)
2. **Use descriptive names**: Make it easy to understand what data each file contains
3. **Maintain type definitions**: Always export types alongside data
4. **Document changes**: If you add new fields, update this README
5. **Validate data**: Ensure all required fields are present before committing changes

## Notes

- Icon components are imported from `lucide-react` in data files where needed
- Color gradients use HSL format for consistency
- Skill levels are represented as numbers (0-100) for progress bars
