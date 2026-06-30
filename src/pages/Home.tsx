import React, { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { newsData, NewsItem } from "../data/news";
import { Hero } from "../components/Hero";
import { Categories } from "../components/Categories";
import { NewsCard } from "../components/NewsCard";
import { Trending } from "../components/Trending";
import { Videos } from "../components/Videos";
import { Newsletter } from "../components/Newsletter";
import { LoadingSkeleton } from "../components/LoadingSkeleton";
import { Search, ChevronUp, RefreshCw, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HomeProps {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
}

export const Home: React.FC<HomeProps> = ({
  selectedCategory,
  setSelectedCategory,
}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const gridSectionRef = useRef<HTMLDivElement>(null);

  // Monitor search parameters from Navbar redirects
  useEffect(() => {
    const catParam = searchParams.get("category");
    if (catParam) {
      setSelectedCategory(catParam);
      // clean search params
      setSearchParams({}, { replace: true });

      // scroll down to news grid
      setTimeout(() => {
        gridSectionRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }
  }, [searchParams, setSelectedCategory, setSearchParams]);

  // Monitor scroll height to show/hide "Scroll to Top" button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Filter logic
  const filteredNews = newsData.filter((item) => {
    // 1. Category Filter
    const matchesCategory =
      selectedCategory === "All" ||
      selectedCategory === "Latest" ||
      item.category.toLowerCase() === selectedCategory.toLowerCase();

    // 2. Search Query Filter
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      query === "" ||
      item.title.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.author.toLowerCase().includes(query) ||
      item.tags.some((tag) => tag.toLowerCase().includes(query));

    return matchesCategory && matchesSearch;
  });

  // Simulate loading screen when search or category changes
  const handleCategorySelect = (category: string) => {
    setIsLoading(true);
    setSelectedCategory(category);
    setTimeout(() => {
      setIsLoading(false);
    }, 400);

    // scroll to news grid
    gridSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const resetFilters = () => {
    setSearchQuery("");
    handleCategorySelect("All");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div id="home-page" className="space-y-6">
      {/* Hero Block */}
      <Hero />

      {/* Interactive Categories Selector */}
      <Categories
        selectedCategory={selectedCategory}
        onSelectCategory={handleCategorySelect}
      />

      {/* Main content split grid: Articles on left, Trending sidebar on right */}
      <div
        id="latest-news-section"
        ref={gridSectionRef}
        className="grid grid-cols-1 lg:grid-cols-4 gap-8 pt-8 scroll-mt-20"
      >
        {/* Left Side: Dynamic Articles lists */}
        <div className="lg:col-span-3 space-y-6">
          {/* Header & Local search filters */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-100 dark:border-neutral-900">
            <div>
              <span className="text-[10px] font-bold text-red-500 uppercase tracking-widest block">
                Channel Feed
              </span>
              <h2 className="text-xl md:text-2xl font-extrabold text-neutral-800 dark:text-neutral-100">
                {selectedCategory === "All" ? "Latest Headliners" : `${selectedCategory} Desk`}
              </h2>
            </div>

            {/* Local Search Input on Grid */}
            <div className="relative flex items-center max-w-xs w-full">
              <input
                id="feed-search-input"
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search within this feed..."
                className="w-full pl-9 pr-4 py-2 text-xs rounded-full border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 focus:outline-none focus:ring-1 focus:ring-red-500 transition-all"
              />
              <Search className="absolute left-3 w-3.5 h-3.5 text-neutral-400 dark:text-neutral-500" />
            </div>
          </div>

          {/* Render cards list or loading skeletons */}
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="skeleton"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <LoadingSkeleton count={8} type="card" />
              </motion.div>
            ) : filteredNews.length > 0 ? (
              <motion.div
                key="grid"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredNews.map((news) => (
                  <NewsCard key={news.id} news={news} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center p-12 rounded-3xl border border-dashed border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/10"
              >
                <div className="p-4 rounded-full bg-red-500/5 text-red-500 mb-4">
                  <AlertCircle className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold text-neutral-800 dark:text-neutral-200">
                  No Articles Found
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-sm mt-1.5 mb-5 leading-relaxed">
                  We couldn't find any stories matching your query. Try resetting filters to browse all available reports.
                </p>
                <button
                  id="reset-filters-btn"
                  onClick={resetFilters}
                  className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-500 rounded-full cursor-pointer transition-all shadow-md shadow-red-500/10"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>View All Stories</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Side: Trending column list */}
        <div className="lg:col-span-1 space-y-6 lg:sticky lg:top-24 h-fit">
          <Trending />
        </div>
      </div>

      {/* Media broadcast sliders block */}
      <Videos />

      {/* Newsletter signup container */}
      <Newsletter />

      {/* Floating Action Button (Scroll to top) */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            id="fab-scroll-top"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 p-3 rounded-full cursor-pointer bg-red-600 hover:bg-red-500 text-white shadow-xl hover:shadow-red-500/20 active:scale-95 transition-all z-30 focus:outline-none"
            aria-label="Scroll to top"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Home;
