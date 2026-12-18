import { motion } from "framer-motion";
import { Trophy, Star, TrendingUp } from "lucide-react";
import { portfolioData } from "../data/portfolio";

const Achievements = () => {
  const { achievements } = portfolioData;

  const icons = [Trophy, Star, TrendingUp, Trophy];

  return (
    <section className="py-16 md:py-20 px-6 bg-dark-bg">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-primary-blue text-sm uppercase tracking-wider font-semibold">
            Milestones
          </span>
          <h2 className="text-2xl md:text-3xl font-bold mt-4 text-white">
            Key Achievements
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <motion.div
                key={idx}
                className="group bg-dark-card border border-gray-800 p-6 rounded-2xl hover:border-primary-blue transition-all"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <div className="mb-6">
                  <div className="text-xs text-gray-500 mb-4">
                    {String(idx + 1).padStart(2, "0")}
                  </div>
                  <div className="p-4 bg-primary-blue bg-opacity-10 rounded-xl inline-block group-hover:bg-primary-blue group-hover:bg-opacity-100 transition-all">
                    <Icon className="w-8 h-8 text-primary-blue group-hover:text-white transition-colors" />
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-2 text-white group-hover:text-primary-blue transition-colors">
                  {achievement.title}
                </h3>

                <p className="text-primary-blue font-semibold text-sm mb-3">
                  {achievement.year}
                </p>

                <p className="text-gray-400 text-sm leading-relaxed">
                  {achievement.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
