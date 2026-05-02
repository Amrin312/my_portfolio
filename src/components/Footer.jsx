import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-10 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Logo / Name */}
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          {`<Amrin />`}
        </h3>

        {/* Social Links */}
        <div className="flex items-center gap-4">
          <a
            href="mailto:amrinfathimaaf321@gmail.com"
            className="p-2 rounded-lg hover:bg-gray-100 dark:text-white dark:hover:bg-gray-800 transition"
          >
            <Mail size={18} />
          </a>

          <a
            href="https://www.linkedin.com/in/amrin312/"
            target="_blank"
            className="p-2 rounded-lg hover:bg-gray-100 dark:text-white dark:hover:bg-gray-800 transition"
          >
            <Linkedin size={18} />
          </a>

          <a
            href="https://github.com/Amrin312"
            target="_blank"
            className="p-2 rounded-lg hover:bg-gray-100 dark:text-white dark:hover:bg-gray-800 transition"
          >
            <Github size={18} />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-sm text-gray-600 dark:text-gray-400">
          © 2026 Amrin. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;