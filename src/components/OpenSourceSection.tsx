import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { contributions } from "@/data/opensource";
import { useEffect, useState } from "react";

interface RepoStats {
  [key: string]: number;
}

export const OpenSourceSection = () => {
  const [repoStars, setRepoStars] = useState<RepoStats>({});

  useEffect(() => {
    const fetchStars = async () => {
      const stats: RepoStats = {};
      
      for (const contrib of contributions) {
        try {
          const response = await fetch(
            `https://api.github.com/repos/${contrib.owner}/${contrib.repo}`
          );
          if (response.ok) {
            const data = await response.json();
            stats[contrib.project] = data.stargazers_count;
          }
        } catch (error) {
          console.error(`Failed to fetch stars for ${contrib.project}:`, error);
        }
      }
      
      setRepoStars(stats);
    };

    fetchStars();
  }, []);

  const formatStars = (stars: number): string => {
    if (stars >= 1000) {
      return `${(stars / 1000).toFixed(1)}k`;
    }
    return stars.toString();
  };

  return (
    <section id="opensource" className="py-24 px-4 bg-card/20">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-6 text-gradient">Open Source Contributions</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8" />
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Giving back to the community that helped me grow
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {contributions.map((contrib, index) => (
            <motion.a
              key={contrib.project}
              href={contrib.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="card-glass p-6 rounded-xl hover-glow group cursor-pointer block"
            >
              <h3 className="text-2xl font-bold mb-3 text-primary group-hover:text-primary/80 transition-colors">
                {contrib.project}
              </h3>
              <p className="text-muted-foreground mb-4">{contrib.description}</p>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <span className="text-sm font-medium">
                  {repoStars[contrib.project] !== undefined
                    ? formatStars(repoStars[contrib.project])
                    : "Loading..."}
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/search?q=is%3Apr+is%3Amerged+author%3Adeepam02+is%3Apublic+&type=pullrequests"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 card-glass rounded-lg font-semibold hover-glow"
          >
            View All Contributions
            <ExternalLink className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

const ExternalLink = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);
