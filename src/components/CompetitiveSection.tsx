import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const platforms = [
  {
    name: "LeetCode",
    handle: "ankush-cod",
    url: "https://leetcode.com/",
    stats: [
      { label: "Problems Solved", value: "200+" },
      { label: "Contest Rating", value: "1500+" },
      { label: "Max Streak", value: "30 days" },
    ],
    color: "from-amber-500/20 to-amber-600/5",
  },
  {
    name: "Codeforces",
    handle: "ankush-cod",
    url: "https://codeforces.com/",
    stats: [
      { label: "Problems Solved", value: "150+" },
      { label: "Rating", value: "Pupil" },
      { label: "Contests", value: "20+" },
    ],
    color: "from-blue-500/20 to-blue-600/5",
  },
];

const CompetitiveSection = () => {
  return (
    <section id="competitive" className="section-padding">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-foreground">
            Competitive Programming
          </h2>
          <div className="w-16 h-1 bg-primary rounded mb-10" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {platforms.map((platform, i) => (
            <motion.div
              key={platform.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -3 }}
              className={`glass rounded-xl p-6 glow-border bg-gradient-to-br ${platform.color}`}
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-xl text-foreground">{platform.name}</h3>
                <a
                  href={platform.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <ExternalLink size={18} />
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {platform.stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-lg font-bold text-primary">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CompetitiveSection;
