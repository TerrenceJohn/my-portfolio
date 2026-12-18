import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import { portfolioData } from "../data/portfolio";

const Certifications = () => {
  const { certifications } = portfolioData;

  return (
    <section id="certifications" className="py-16 md:py-20 px-6 bg-dark-bg">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-primary-blue text-xs uppercase tracking-widest font-semibold">
            Credentials
          </span>
          <h2 className="text-2xl md:text-3xl font-bold mt-2 text-white">
            Certifications
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-3">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.title}
              className="flex items-start gap-3 p-4 rounded-xl bg-dark-card/60 border border-white/10 hover:border-primary-blue/50 transition-colors"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.03 }}
            >
              <BadgeCheck className="w-5 h-5 text-primary-blue shrink-0 mt-0.5" />
              <div className="min-w-0">
                <h3 className="text-sm font-medium text-white leading-snug">
                  {cert.title}
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  <span className="text-primary-light">{cert.issuer}</span> ·{" "}
                  {cert.date}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
