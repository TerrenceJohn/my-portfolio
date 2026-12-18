import { portfolioData } from "../data/portfolio";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-6 bg-gray-100 dark:bg-dark-bg border-t border-gray-200 dark:border-gray-800">
      <div className="container mx-auto max-w-5xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              {portfolioData.personal.name}
            </h3>
            <p className="text-gray-600 dark:text-gray-500 text-sm">
              © {currentYear} All rights reserved.
            </p>
          </div>

          <div className="flex gap-8">
            <a
              href="#home"
              className="text-gray-600 dark:text-gray-400 hover:text-primary-blue transition-colors text-sm"
            >
              Home
            </a>
            <a
              href="#about"
              className="text-gray-600 dark:text-gray-400 hover:text-primary-blue transition-colors text-sm"
            >
              About
            </a>
            <a
              href="#work"
              className="text-gray-600 dark:text-gray-400 hover:text-primary-blue transition-colors text-sm"
            >
              Work
            </a>
            <a
              href="#contact"
              className="text-gray-600 dark:text-gray-400 hover:text-primary-blue transition-colors text-sm"
            >
              Contact
            </a>
          </div>

          <p className="text-gray-600 dark:text-gray-500 text-sm">
            Built with React + TypeScript
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
