import React from "react";
import { Sun, Moon } from "lucide-react";
import { useDarkMode } from "../hooks/useDarkMode";
import { motion } from "motion/react";

export const DarkModeToggle: React.FC = () => {
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  return (
    <button
      id="theme-toggle-btn"
      onClick={toggleDarkMode}
      className="relative flex items-center justify-center p-2 rounded-full cursor-pointer bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 transition-colors duration-200 focus:outline-none"
      aria-label="Toggle Theme"
    >
      <motion.div
        initial={false}
        animate={{ rotate: isDarkMode ? 180 : 0, scale: isDarkMode ? 0 : 1 }}
        transition={{ duration: 0.3 }}
        className={isDarkMode ? "absolute" : "relative"}
      >
        <Sun className="w-5 h-5 text-amber-500" />
      </motion.div>
      <motion.div
        initial={false}
        animate={{ rotate: isDarkMode ? 0 : -180, scale: isDarkMode ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className={isDarkMode ? "relative" : "absolute"}
      >
        <Moon className="w-5 h-5 text-red-500" />
      </motion.div>
    </button>
  );
};

export default DarkModeToggle;
