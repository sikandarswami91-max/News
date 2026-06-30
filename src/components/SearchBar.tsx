import React, { useState, useEffect, useRef } from "react";
import { Search, X } from "lucide-react";
import { newsData, NewsItem } from "../data/news";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";

interface SearchBarProps {
  placeholder?: string;
  onSearchChange?: (query: string) => void;
  externalQuery?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = "Search news by title, category, author...",
  onSearchChange,
  externalQuery = "",
}) => {
  const [query, setQuery] = useState(externalQuery);
  const [results, setResults] = useState<NewsItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    setQuery(externalQuery);
  }, [externalQuery]);

  // Handle outside click to close results dropdown
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  // Filter local news data
  useEffect(() => {
    if (query.trim() === "") {
      setResults([]);
      return;
    }

    const filtered = newsData.filter((item) => {
      const q = query.toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q)
      );
    });
    setResults(filtered);
  }, [query]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    setIsOpen(true);
    if (onSearchChange) {
      onSearchChange(val);
    }
  };

  const handleClear = () => {
    setQuery("");
    setResults([]);
    setIsOpen(false);
    if (onSearchChange) {
      onSearchChange("");
    }
  };

  const handleResultClick = (id: string) => {
    setIsOpen(false);
    setQuery("");
    navigate(`/news/${id}`);
  };

  return (
    <div id="search-container" ref={containerRef} className="relative w-full max-w-md">
      <div className="relative flex items-center">
        <input
          id="search-input"
          type="text"
          value={query}
          onChange={handleInputChange}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          className="w-full pl-10 pr-10 py-2 text-sm rounded-full border border-neutral-300 dark:border-neutral-700 bg-white/70 dark:bg-neutral-900/70 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-red-500 text-neutral-800 dark:text-neutral-100 placeholder-neutral-400 dark:placeholder-neutral-500 transition-all duration-300 shadow-sm"
        />
        <Search className="absolute left-3.5 w-4 h-4 text-neutral-400 dark:text-neutral-500" />
        {query && (
          <button
            id="search-clear-btn"
            onClick={handleClear}
            className="absolute right-3 p-0.5 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-800 text-neutral-400 dark:text-neutral-500 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <AnimatePresence>
        {isOpen && results.length > 0 && (
          <motion.div
            id="search-results-dropdown"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 right-0 mt-2 max-h-80 overflow-y-auto rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 shadow-xl z-50 divide-y divide-neutral-100 dark:divide-neutral-900"
          >
            <div className="p-2 text-[11px] font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 px-4">
              Search Results ({results.length})
            </div>
            {results.map((item) => (
              <button
                key={item.id}
                onClick={() => handleResultClick(item.id)}
                className="w-full text-left px-4 py-3 hover:bg-neutral-50 dark:hover:bg-neutral-900 flex items-start gap-3 transition-colors duration-150 cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-lg object-cover flex-shrink-0 border border-neutral-200 dark:border-neutral-800"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-red-500 bg-red-50 dark:bg-red-950/40 px-1.5 py-0.5 rounded">
                      {item.category}
                    </span>
                    <span className="text-[10px] text-neutral-400 dark:text-neutral-500">
                      {item.author}
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-neutral-800 dark:text-neutral-200 line-clamp-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-neutral-400 dark:text-neutral-500 line-clamp-1">
                    {item.description}
                  </p>
                </div>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SearchBar;
