import { Mail, Linkedin, Github } from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300"
    >
      <div className="max-w-4xl mx-auto px-4 text-center">
        
        {/* Heading */}
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
          Let’s Work <span className="text-gray-500">Together</span>
        </h2>

        <p className="mt-3 text-gray-600 dark:text-gray-400">
           Currently open to remote and onsite roles and collaborations.
        </p>

        {/* Contact Card */}
        <div className="mt-10 p-6 rounded-2xl bg-white dark:bg-gray-900 shadow-sm">
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            
            {/* Email (Primary CTA) */}
            <a
              href="mailto:amrinfathimaaf321@gmail.com"
              className="flex items-center gap-2 px-5 py-3 rounded-lg bg-black text-white hover:bg-gray-800 transition"
            >
              <Mail size={18} />
              Email Me
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/amrin312/"
              target="_blank"
              className="flex items-center gap-2 px-5 py-3 rounded-lg border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 dark:text-white transition"
            >
              <Linkedin size={18} />
              LinkedIn
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/Amrin312"
              target="_blank"
              className="flex items-center gap-2 px-5 py-3 rounded-lg border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 dark:text-white transition"
            >
              <Github size={18} />
              GitHub
            </a>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;