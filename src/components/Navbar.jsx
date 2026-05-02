import { useContext } from "react";
import { Sun, Moon } from "lucide-react";
import { ThemeContext } from "../context/ThemeContext";
import RESUME from '../assets/Amrin_Fathima.pdf';


export default function Navbar() {
  const { toggleTheme, theme } = useContext(ThemeContext);

  return (
    <header className="fixed top-0 w-full z-50 backdrop-blur-md bg-white/80 dark:bg-gray-900/80 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <span className="font-bold text-lg text-slate-900 dark:text-slate-100">
          {`<Amrin />`}
        </span>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
          {/* <a href="#about" className="hover:text-indigo-500 transition">About</a> */}
          <a href="#skills" className="hover:text-indigo-500 transition">Skills</a>
          <a href="#experience" className="hover:text-indigo-500 transition">Experience</a>
          <a href="#projects" className="hover:text-indigo-500 transition">Projects</a>
          <a href="#contact" className="hover:text-indigo-500 transition">Connect</a>

        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-md border dark:text-white border-slate-300 dark:border-slate-700 
                       hover:border-indigo-500 hover:bg-slate-100 dark:hover:bg-slate-800 
                       transition"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Resume */}
          <a
            href={RESUME}
            download
            className="px-4 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 
                       text-white text-sm font-medium transition shadow-sm"
          >
            Resume
          </a>

        </div>
      </div>
    </header>
  );
} 