import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { newsData, NewsItem } from "../data/news";
import { ChevronLeft, ChevronRight, Clock, Star, Flame } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const Hero: React.FC = () => {
  // Get top 3 articles for the main carousel
  const carouselItems = newsData.slice(0, 3);
  // Get 2 secondary articles as Editor's Choice cards
  const editorPicks = newsData.slice(3, 5);

  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-slide every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % carouselItems.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [carouselItems.length]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + carouselItems.length) % carouselItems.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % carouselItems.length);
  };

  const currentItem = carouselItems[activeIndex];

  return (
    <section id="hero-section" className="py-6">
      {/* Main Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Carousel Slider */}
        <div className="lg:col-span-2 relative rounded-3xl overflow-hidden min-h-[400px] md:h-[500px] flex flex-col justify-end p-6 md:p-10 bg-neutral-900 border border-neutral-800 shadow-2xl group">
          {/* Background Images with transitions */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentItem.id}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0"
            >
              <img
                src={currentItem.image}
                alt={currentItem.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              {/* Gradient Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/50 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/40 via-transparent to-transparent" />
            </motion.div>
          </AnimatePresence>

          {/* Slider content */}
          <div className="relative z-10 space-y-4 max-w-2xl">
            <div className="flex items-center gap-2.5">
              <span className="bg-gradient-to-r from-red-600 to-red-800 text-white font-black text-[10px] tracking-wider uppercase px-3 py-1.5 rounded-full shadow-md">
                {currentItem.category}
              </span>
              <span className="text-[10px] font-bold text-red-200/90 flex items-center gap-1 bg-black/40 backdrop-blur-md px-2.5 py-1.5 rounded-full border border-white/5">
                <Clock className="w-3 h-3 text-red-500" />
                {currentItem.readTime}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentItem.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="space-y-2"
              >
                <h1 className="text-xl md:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight hover:text-red-400 transition-colors">
                  <Link to={`/news/${currentItem.id}`}>{currentItem.title}</Link>
                </h1>
                <p className="text-sm text-neutral-300 line-clamp-2 md:line-clamp-3 font-medium leading-relaxed">
                  {currentItem.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Pagination Controls */}
            <div className="flex items-center justify-between pt-4 border-t border-white/10 mt-4">
              {/* Manual Nav Dots */}
              <div className="flex items-center gap-2">
                {carouselItems.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative h-2 rounded-full cursor-pointer transition-all duration-300 ${
                      idx === activeIndex ? "w-8 bg-red-500" : "w-2 bg-white/40 hover:bg-white/60"
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

              {/* Prev / Next Arrows */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="p-2.5 rounded-full bg-black/40 border border-white/10 text-white hover:bg-black/60 hover:scale-105 active:scale-95 transition-all cursor-pointer focus:outline-none"
                  aria-label="Previous Slide"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-2.5 rounded-full bg-black/40 border border-white/10 text-white hover:bg-black/60 hover:scale-105 active:scale-95 transition-all cursor-pointer focus:outline-none"
                  aria-label="Next Slide"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Floating Cards (Editor's Choice) */}
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-2 font-bold text-neutral-800 dark:text-neutral-100 uppercase text-xs tracking-wider">
            <Star className="w-4 h-4 text-red-500 fill-current" />
            <span>Editor's Selection</span>
          </div>

          {editorPicks.map((news) => (
            <motion.article
              key={news.id}
              whileHover={{ y: -6 }}
              className="flex-1 flex gap-4 p-4 rounded-3xl border border-neutral-200/60 dark:border-neutral-800/60 bg-white/60 dark:bg-neutral-900/40 backdrop-blur-md shadow-lg group relative overflow-hidden"
            >
              {/* Image */}
              <Link
                to={`/news/${news.id}`}
                className="w-24 md:w-28 aspect-square rounded-2xl overflow-hidden block relative flex-shrink-0 border border-neutral-100 dark:border-neutral-800"
              >
                <img
                  src={news.image}
                  alt={news.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </Link>

              {/* Content */}
              <div className="flex flex-col justify-center min-w-0 flex-1">
                <span className="text-[9px] font-black text-red-600 dark:text-red-400 uppercase tracking-widest mb-1">
                  {news.category}
                </span>
                <h3 className="text-sm font-bold text-neutral-800 dark:text-neutral-100 group-hover:text-red-500 dark:group-hover:text-red-400 transition-colors line-clamp-2 leading-snug">
                  <Link to={`/news/${news.id}`}>{news.title}</Link>
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-1 mt-1.5 leading-relaxed">
                  {news.description}
                </p>
                <div className="flex items-center gap-2 text-[10px] text-neutral-400 dark:text-neutral-500 mt-2">
                  <span>By {news.author}</span>
                  <span>•</span>
                  <span>{news.readTime}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
