import { motion } from "framer-motion";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";
import { portfolioData } from "../data/portfolio";

const Projects = () => {
  const { projects } = portfolioData;

  return (
    <section id="work" className="py-16 md:py-20 px-6 bg-dark-bg">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          className="flex justify-between items-end mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <span className="text-primary-blue text-sm uppercase tracking-wider font-semibold">
              Selected Work
            </span>
            <h2 className="text-2xl md:text-3xl font-bold mt-2 text-white">
              Things I've
              <br />
              <span className="italic font-light">built &amp; deployed</span>
            </h2>
          </div>

          <motion.a
            href="https://github.com/TerrenceJohn"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex group px-6 py-3 bg-primary-blue text-white rounded-full font-semibold items-center gap-2 hover:bg-primary-light transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowUpRight className="w-4 h-4" />
            More on GitHub
          </motion.a>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              className="group bg-dark-card border border-gray-800 rounded-2xl overflow-hidden hover:border-primary-blue transition-all"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className="relative h-48 bg-gradient-to-br from-dark-lighter to-dark-bg overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-40 group-hover:opacity-60 group-hover:scale-110 transition-all duration-500"
                />

                <div className="absolute top-4 left-4">
                  <div className="px-3 py-1 bg-dark-bg bg-opacity-80 backdrop-blur-sm rounded-full text-xs text-gray-400 border border-gray-800">
                    {String(idx + 1).padStart(2, "0")}
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-white group-hover:text-primary-blue transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4 text-sm leading-relaxed line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.slice(0, 3).map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-dark-bg border border-gray-800 text-gray-400 rounded-full text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 pt-4 border-t border-gray-800">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-gray-400 hover:text-primary-blue transition-colors text-sm"
                    >
                      <Github className="w-4 h-4" /> Code
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-gray-400 hover:text-primary-blue transition-colors text-sm"
                    >
                      <ExternalLink className="w-4 h-4" /> Demo
                    </a>
                  )}

                  <div className="ml-auto">
                    <div className="w-10 h-10 bg-primary-blue bg-opacity-10 rounded-full flex items-center justify-center group-hover:bg-primary-blue group-hover:bg-opacity-100 transition-all">
                      <ArrowUpRight className="w-5 h-5 text-primary-blue group-hover:text-white transition-colors" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
