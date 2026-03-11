import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Competitive Programming Tracker",
    description: "A web app to track competitive programming progress across multiple platforms with analytics and visualizations.",
    tech: ["React", "Tailwind CSS", "API Integration"],
    github: "https://github.com/Ankush-cod",
    live: "#",
  },
  {
    title: "GitHub Profile Analyzer",
    description: "Analyze any GitHub profile to get insights about repositories, contributions, and most used languages.",
    tech: ["JavaScript", "GitHub API", "Chart.js"],
    github: "https://github.com/Ankush-cod",
    live: "#",
  },
  {
    title: "Responsive YouTube Clone UI",
    description: "A pixel-perfect responsive clone of YouTube's user interface built with modern CSS techniques.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Ankush-cod",
    live: "#",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-padding">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-foreground">Projects</h2>
          <div className="w-16 h-1 bg-primary rounded mb-10" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass rounded-xl p-6 glow-border flex flex-col"
            >
              <h3 className="font-semibold text-lg text-foreground mb-2">{project.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 flex-1">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono px-2 py-1 rounded bg-primary/10 text-primary"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Github size={15} /> Code
                </a>
                <a
                  href={project.live}
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <ExternalLink size={15} /> Live Demo
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
