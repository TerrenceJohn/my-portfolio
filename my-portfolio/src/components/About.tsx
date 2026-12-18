import { motion } from "framer-motion";
import { MapPin, Mail, GraduationCap, ArrowRight } from "lucide-react";
import { portfolioData } from "../data/portfolio";

const About = () => {
  const { personal, education } = portfolioData;

  return (
    <section id="about" className="py-16 md:py-20 px-6 bg-gray-50 dark:bg-dark-card">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-primary-blue text-sm uppercase tracking-wider font-semibold">
            About Me
          </span>
          <h2 className="text-2xl md:text-3xl font-bold mt-4 text-gray-900 dark:text-white max-w-3xl mx-auto leading-tight">
            A student developer who{" "}
            <span className="italic font-light">ships real projects</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left Column - Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-white dark:bg-dark-bg border border-gray-200 dark:border-gray-800 p-6 rounded-2xl">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg mb-6">
                {personal.bio}
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                  <div className="p-2 bg-primary-blue bg-opacity-10 rounded-lg">
                    <MapPin className="w-5 h-5 text-primary-blue" />
                  </div>
                  <span>{personal.location}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                  <div className="p-2 bg-primary-blue bg-opacity-10 rounded-lg">
                    <Mail className="w-5 h-5 text-primary-blue" />
                  </div>
                  <a
                    href={`mailto:${personal.email}`}
                    className="hover:text-primary-blue transition-colors"
                  >
                    {personal.email}
                  </a>
                </div>
              </div>

              <motion.button
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="mt-8 group px-6 py-3 bg-primary-blue text-white rounded-full font-semibold flex items-center gap-2 hover:bg-primary-light transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ArrowRight className="w-4 h-4" />
                Let's work together
              </motion.button>
            </div>
          </motion.div>

          {/* Right Column - Education */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {education.map((edu, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-dark-bg border border-gray-200 dark:border-gray-800 p-6 rounded-2xl"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-primary-blue bg-opacity-10 rounded-xl">
                    <GraduationCap className="w-6 h-6 text-primary-blue" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                      {edu.degree}
                    </h3>
                    <p className="text-primary-blue font-semibold">
                      {edu.institution}
                    </p>
                    <p className="text-gray-500 text-sm">{edu.period}</p>
                    {(edu.gpa || (edu.awards && edu.awards.length > 0)) && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {edu.gpa && (
                          <span className="px-2.5 py-1 bg-primary-blue/10 border border-primary-blue/30 rounded-full text-xs font-medium text-primary-light">
                            GWA: {edu.gpa}
                          </span>
                        )}
                        {edu.awards?.map((award) => (
                          <span
                            key={award}
                            className="px-2.5 py-1 bg-dark-card border border-gray-800 rounded-full text-xs text-gray-300"
                          >
                            {award}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-200 dark:border-gray-800">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-3">
                    Key Coursework:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {edu.coursework.map((course, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 bg-gray-100 dark:bg-dark-card border border-gray-200 dark:border-gray-800 rounded-full text-sm text-gray-700 dark:text-gray-400"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
