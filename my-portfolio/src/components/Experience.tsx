import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolio";

const Experience = () => {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="py-16 md:py-20 px-6 bg-dark-bg">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-primary-blue text-xs uppercase tracking-widest font-semibold">
            Journey
          </span>
          <h2 className="text-2xl md:text-3xl font-bold mt-2 text-white">
            Experience
          </h2>
        </motion.div>

        <ol className="relative border-l border-white/10 ml-2 space-y-8">
          {experience.map((exp, idx) => (
            <motion.li
              key={exp.title}
              className="pl-6 relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
            >
              <span className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-primary-blue ring-4 ring-dark-bg" />
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-lg font-semibold text-white">
                  {exp.title}
                </h3>
                <span className="text-xs text-gray-500 font-mono">
                  {exp.period}
                </span>
              </div>
              <p className="text-sm text-primary-light mb-2">{exp.company}</p>
              <p className="text-sm text-gray-400 mb-3 max-w-3xl">
                {exp.description}
              </p>
              <ul className="space-y-1.5">
                {exp.achievements.map((a) => (
                  <li
                    key={a}
                    className="text-sm text-gray-300 flex gap-2 before:content-['›'] before:text-primary-blue"
                  >
                    {a}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
