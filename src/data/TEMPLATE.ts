/**
 * TEMPLATE: Use this as a starting point for new data files
 * 
 * Instructions:
 * 1. Copy this file and rename it (e.g., `blog-posts.ts`)
 * 2. Define your TypeScript interface(s)
 * 3. Create and export your data array
 * 4. Add export to `index.ts`
 * 5. Import in your component
 */

// Example: Blog Posts Data

// 1. Define your interface(s)
export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: string;
  tags: string[];
  coverImage?: string;
}

// 2. Create your data array
export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Getting Started with React",
    excerpt: "A comprehensive guide to building your first React application",
    content: "Full article content here...",
    author: "John Doe",
    publishedAt: "2024-01-15",
    tags: ["React", "JavaScript", "Tutorial"],
    coverImage: "/images/react-guide.jpg",
  },
  // Add more items...
];

// 3. Optional: Export helper functions
export const getBlogPostById = (id: string): BlogPost | undefined => {
  return blogPosts.find(post => post.id === id);
};

export const getBlogPostsByTag = (tag: string): BlogPost[] => {
  return blogPosts.filter(post => post.tags.includes(tag));
};

/**
 * Then in your component:
 * 
 * import { blogPosts, getBlogPostById } from '@/data/blog-posts';
 * 
 * export const BlogSection = () => {
 *   return (
 *     <div>
 *       {blogPosts.map(post => (
 *         <article key={post.id}>
 *           <h2>{post.title}</h2>
 *           <p>{post.excerpt}</p>
 *         </article>
 *       ))}
 *     </div>
 *   );
 * };
 */
