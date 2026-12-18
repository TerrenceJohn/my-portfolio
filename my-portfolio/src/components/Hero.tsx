import { motion } from "framer-motion";
import { ArrowRight, ArrowDown, Download } from "lucide-react";
import { portfolioData } from "../data/portfolio";

const Hero = () => {
  const { personal, socials, projects, certifications } = portfolioData;
  const firstName = personal.name.split(" ").slice(0, 2).join(" ");

  const stats = [
    { value: `${certifications.length}+`, label: "Certifications" },
    { value: `${projects.length}`, label: "Projects" },
    { value: "GCP · AWS", label: "Cloud" },
  ];

  const go = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-6 pt-28 pb-20 overflow-hidden bg-dark-bg"
    >
      {/* Ambient glow */}
      <div className="absolute -top-40 -left-40 w-[32rem] h-[32rem] rounded-full bg-primary-blue/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[28rem] h-[28rem] rounded-full bg-primary-light/10 blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            className="text-center lg:text-left space-y-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-dark-card border border-gray-800 rounded-full text-sm text-gray-300">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
              </span>
              Open to internships &amp; opportunities
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Hi, I'm <span className="text-gradient">{firstName}</span>
              <br />
              <span className="italic font-light text-gray-300">
                I build for web &amp; cloud
              </span>
            </h1>

            <p className="text-gray-300 text-base md:text-lg font-medium">
              {personal.title}
            </p>

            <p className="text-gray-400 text-base md:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
              3rd-year BS Computer Science student at the University of
              Cabuyao. I build full-stack apps with React, TypeScript and
              FastAPI, and deploy them on Google Cloud and AWS.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <motion.button
                onClick={() => go("work")}
                className="px-8 py-4 bg-primary-blue text-white rounded-full font-semibold flex items-center justify-center gap-3 hover:bg-primary-light transition-colors shadow-lg shadow-primary-blue/20"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                View my projects
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              <motion.a
                href="/Manlapaz_Resume.pdf"
                download="Terrence_John_Manlapaz_CV.pdf"
                className="px-8 py-4 border border-gray-700 text-white rounded-full font-semibold flex items-center justify-center gap-3 hover:border-primary-blue hover:text-primary-blue transition-colors"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Download className="w-5 h-5" />
                Download CV
              </motion.a>
            </div>

            <div className="flex items-center gap-3 justify-center lg:justify-start">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target={s.url.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="p-3 bg-dark-card border border-gray-800 rounded-xl text-gray-300 hover:text-white hover:border-primary-blue hover:bg-primary-blue transition-all"
                >
                  <s.icon className="w-5 h-5" />
                </a>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0 pt-4 border-t border-gray-800">
              {stats.map((s) => (
                <div key={s.label} className="pt-4">
                  <p className="text-xl md:text-2xl font-bold text-white">
                    {s.value}
                  </p>
                  <p className="text-xs md:text-sm text-gray-500">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-primary-blue to-primary-light opacity-30 blur-xl" />
              <img
                src="/images/profile.jpg"
                alt={`Portrait of ${personal.name}`}
                className="relative w-full h-full object-cover rounded-3xl shadow-2xl border-4 border-dark-lighter"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = personal.avatar;
                }}
              />

              <motion.div
                className="absolute -top-5 -right-3 sm:-right-8 px-4 py-2 bg-dark-card border border-gray-800 rounded-full text-sm text-gray-200 shadow-lg"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 }}
              >
                ⚛️ Full Stack
              </motion.div>
              <motion.div
                className="absolute top-1/2 -left-3 sm:-left-10 px-4 py-2 bg-dark-card border border-gray-800 rounded-full text-sm text-gray-200 shadow-lg"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 }}
              >
                ☁️ Cloud
              </motion.div>
              <motion.div
                className="absolute -bottom-12 left-1/2 -translate-x-1/2 bg-dark-card px-6 py-3 rounded-full shadow-xl border-2 border-primary-blue whitespace-nowrap"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
              >
                <p className="font-bold text-sm text-white">
                  BSCS · University of Cabuyao
                </p>
              </motion.div>
              <motion.div
                className="absolute -bottom-3 -right-3 sm:-right-8 px-4 py-2 bg-dark-card border border-gray-800 rounded-full text-sm text-gray-200 shadow-lg"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.1 }}
              >
                🤖 AI / ML
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <button
        onClick={() => go("about")}
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-500 hover:text-primary-blue transition-colors animate-bounce hidden md:block"
      >
        <ArrowDown className="w-6 h-6" />
      </button>
    </section>
  );
};

export default Hero;
