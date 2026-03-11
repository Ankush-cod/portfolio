import { motion } from "framer-motion";
import { GitFork, Star, Users, BookOpen } from "lucide-react";
import { useEffect, useState } from "react";

interface GitHubData {
  public_repos: number;
  followers: number;
  following: number;
  avatar_url: string;
  bio: string | null;
}

const GitHubSection = () => {
  const [data, setData] = useState<GitHubData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.github.com/users/Ankush-cod")
      .then((res) => res.json())
      .then((d) => { setData(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const stats = data
    ? [
        { icon: BookOpen, label: "Repositories", value: data.public_repos },
        { icon: Users, label: "Followers", value: data.followers },
        { icon: Star, label: "Following", value: data.following },
      ]
    : [];

  return (
    <section id="github" className="section-padding bg-surface/50">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-foreground">GitHub Stats</h2>
          <div className="w-16 h-1 bg-primary rounded mb-10" />
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="glass rounded-xl p-6 animate-pulse h-28" />
            ))}
          </div>
        ) : data ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass rounded-xl p-6 glow-border text-center"
                >
                  <stat.icon className="mx-auto text-primary mb-3" size={28} />
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* GitHub contribution chart embed */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="glass rounded-xl p-6 glow-border"
            >
              <img
                src="https://ghchart.rshah.org/2dd4bf/Ankush-cod"
                alt="Ankush's GitHub Contribution Chart"
                className="w-full rounded-lg"
                loading="lazy"
              />
            </motion.div>
          </>
        ) : (
          <p className="text-muted-foreground">Unable to load GitHub data.</p>
        )}
      </div>
    </section>
  );
};

export default GitHubSection;
