import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { portfolioData } from "../data/portfolio";

const links = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "work" },
  { label: "Skills", id: "skills" },
  { label: "Certifications", id: "certifications" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Highlight the nav link of the section currently in view
  useEffect(() => {
    const ids = [...links.map((l) => l.id), "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const initials = portfolioData.personal.name
    .split(" ")
    .filter((_, i, a) => i === 0 || i === a.length - 1)
    .map((w) => w[0])
    .join("");

  return (
    <motion.header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-dark-bg/90 backdrop-blur-lg border-b border-gray-800"
          : "bg-transparent"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <nav
        className="container mx-auto px-6 py-4"
        aria-label="Main navigation"
      >
        <div className="flex justify-between items-center">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-3 text-white font-bold"
            aria-label="Back to top"
          >
            <span className="w-9 h-9 rounded-lg bg-primary-blue flex items-center justify-center text-sm">
              {initials}
            </span>
            <span className="hidden sm:inline text-lg">
              {portfolioData.personal.name}
            </span>
          </button>

          <div className="flex items-center gap-6">
            <div className="hidden lg:flex space-x-7">
              {links.map((l) => (
                <button
                  key={l.id}
                  onClick={() => go(l.id)}
                  className={`text-sm font-medium transition-colors ${
                    active === l.id
                      ? "text-primary-blue"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            <motion.a
              href="/Manlapaz_Resume.pdf"
              download="Terrence_John_Manlapaz_CV.pdf"
              className="hidden sm:flex items-center gap-2 px-6 py-2 bg-primary-blue text-white rounded-full font-semibold text-sm hover:bg-primary-light transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download className="w-4 h-4" />
              CV
            </motion.a>

            <button
              className="lg:hidden p-2 rounded-lg bg-dark-card text-white"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              className="lg:hidden overflow-hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
            >
              <div className="flex flex-col gap-1 pt-4 pb-2">
                {[...links, { label: "Contact", id: "contact" }].map((l) => (
                  <button
                    key={l.id}
                    onClick={() => go(l.id)}
                    className={`text-left px-3 py-3 rounded-lg font-medium ${
                      active === l.id
                        ? "text-primary-blue bg-dark-card"
                        : "text-gray-300"
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
};

export default Header;
