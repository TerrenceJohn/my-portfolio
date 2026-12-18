import { motion } from "framer-motion";
import { Send, Mail, MapPin, Download } from "lucide-react";
import { portfolioData } from "../data/portfolio";

const Contact = () => {
  const { personal, socials } = portfolioData;

  return (
    <section id="contact" className="py-16 md:py-20 px-6 bg-dark-card">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-primary-blue text-sm uppercase tracking-wider font-semibold">
            Let's Connect
          </span>
          <h2 className="text-2xl md:text-3xl font-bold mt-4 text-white">
            Got an opportunity or idea? Let's talk.
          </h2>
          <p className="text-gray-400 mt-4 text-lg max-w-2xl mx-auto">
            I'm always open to discussing new projects, opportunities, or
            partnerships.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            className="bg-dark-bg border border-gray-800 p-10 md:p-12 rounded-3xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="grid md:grid-cols-2 gap-8 mb-10">
              <div className="group">
                <div className="flex items-start gap-4 p-6 bg-dark-card border border-gray-800 rounded-xl hover:border-primary-blue transition-all">
                  <div className="p-3 bg-primary-blue bg-opacity-10 rounded-xl group-hover:bg-primary-blue group-hover:bg-opacity-100 transition-all">
                    <Mail className="w-6 h-6 text-primary-blue group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1">Email</h3>
                    <a
                      href={`mailto:${personal.email}`}
                      className="text-gray-400 hover:text-primary-blue transition-colors text-sm"
                    >
                      {personal.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="group">
                <div className="flex items-start gap-4 p-6 bg-dark-card border border-gray-800 rounded-xl hover:border-primary-blue transition-all">
                  <div className="p-3 bg-primary-blue bg-opacity-10 rounded-xl group-hover:bg-primary-blue group-hover:bg-opacity-100 transition-all">
                    <MapPin className="w-6 h-6 text-primary-blue group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1">Location</h3>
                    <p className="text-gray-400 text-sm">{personal.location}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
              <motion.a
                href={`mailto:${personal.email}`}
                className="px-8 py-4 bg-primary-blue text-white rounded-full font-semibold hover:bg-primary-light transition-all shadow-lg flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Send className="w-5 h-5" /> Send Email
              </motion.a>

              <motion.a
                href="/Manlapaz_Resume.pdf"
                download="Terrence_John_Manlapaz_CV.pdf"
                className="px-8 py-4 bg-dark-card border-2 border-gray-800 text-white rounded-full font-semibold hover:border-primary-blue transition-all flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Download className="w-5 h-5" /> Download CV
              </motion.a>
            </div>

            <div className="flex justify-center gap-4">
              {socials.map((social, idx) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={idx}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-4 bg-dark-card border border-gray-800 rounded-xl hover:border-primary-blue hover:bg-primary-blue transition-all"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon className="text-xl text-gray-400 group-hover:text-white transition-colors" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
