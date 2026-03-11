import { motion } from "framer-motion";
import { GraduationCap, Target, Code2 } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-foreground">About Me</h2>
          <div className="w-16 h-1 bg-primary rounded mb-10" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4 text-muted-foreground leading-relaxed"
          >
            <p>
              I'm a Computer Science student at MANIT Bhopal with a deep passion for
              solving complex problems through code. My journey in programming started
              with competitive programming, where I developed a strong foundation in
              algorithms and data structures.
            </p>
            <p>
              I love building web applications that are not only functional but also
              visually appealing. I'm constantly learning new technologies and
              frameworks to expand my skillset.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="glass rounded-xl p-5 glow-border">
              <div className="flex items-center gap-3 mb-2">
                <GraduationCap className="text-primary" size={22} />
                <h3 className="font-semibold text-foreground">Education</h3>
              </div>
              <p className="text-sm text-muted-foreground">B.Tech Computer Science</p>
              <p className="text-sm text-muted-foreground">MANIT Bhopal • 2024 – 2028</p>
            </div>

            <div className="glass rounded-xl p-5 glow-border">
              <div className="flex items-center gap-3 mb-2">
                <Target className="text-primary" size={22} />
                <h3 className="font-semibold text-foreground">Interests</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Competitive Programming, Web Development, Problem Solving
              </p>
            </div>

            <div className="glass rounded-xl p-5 glow-border">
              <div className="flex items-center gap-3 mb-2">
                <Code2 className="text-primary" size={22} />
                <h3 className="font-semibold text-foreground">Goal</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Build impactful software and contribute to open-source projects
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
