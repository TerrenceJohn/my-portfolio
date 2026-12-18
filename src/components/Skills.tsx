import { motion } from "framer-motion";
import { Code2, Database, Cloud, Brain, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { portfolioData } from "../data/portfolio";

const iconMap: Record<string, LucideIcon> = {
  Frontend: Code2,
  "Backend & Databases": Database,
  "Cloud & DevOps": Cloud,
  "Tools & Networking": Wrench,
  "AI & Security": Brain,
};

const Skills = () => {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="py-16 md:py-20 px-6 bg-dark-card">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-primary-blue text-xs uppercase tracking-widest font-semibold">
            Toolbox
          </span>
          <h2 className="text-2xl md:text-3xl font-bold mt-2 text-white">
            Skills &amp; Technologies
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4">
          {skills.map((group, idx) => {
            const Icon = iconMap[group.category] || Code2;
            return (
              <motion.div
                key={group.category}
                className={`bg-dark-bg/70 border border-white/10 rounded-2xl p-5 hover:border-primary-blue/50 transition-colors ${
                  idx === 0 ? "md:row-span-1" : ""
                }`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary-blue/10 text-primary-blue">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-white">{group.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 text-sm rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:border-primary-blue/60 transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
