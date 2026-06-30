import React from "react";
import { Link } from "react-router-dom";
import { Bookmark, Heart, ArrowRight, Calendar, User } from "lucide-react";
import { NewsItem } from "../data/news";
import { useAuth } from "../context/AuthContext";
import { motion } from "motion/react";

interface NewsCardProps {
  news: NewsItem;
}

export const NewsCard: React.FC<NewsCardProps> = ({ news }) => {
  const { likedArticles, bookmarkedArticles, toggleLike, toggleBookmark } = useAuth();

  const isLiked = likedArticles.includes(news.id);
  const isBookmarked = bookmarkedArticles.includes(news.id);

  return (
    <motion.article
      id={`news-card-${news.id}`}
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group relative flex flex-col h-full rounded-3xl overflow-hidden border border-neutral-200/60 dark:border-neutral-800/60 bg-white/60 dark:bg-neutral-900/40 backdrop-blur-md shadow-lg hover:shadow-2xl hover:shadow-red-500/10 dark:hover:shadow-red-500/5 transition-all duration-300"
    >
      {/* Glow highlight */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Image container */}
      <div className="relative aspect-video w-full overflow-hidden bg-neutral-100 dark:bg-neutral-800">
        <img
          src={news.image}
          alt={news.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        {/* Category Pill */}
        <span className="absolute top-4 left-4 bg-gradient-to-r from-red-600 to-red-800 text-white font-bold text-[10px] tracking-wider uppercase px-3 py-1.5 rounded-full shadow-lg">
          {news.category}
        </span>

        {/* Floating Quick Action Overlay */}
        <div className="absolute top-4 right-4 flex gap-2">
          <button
            id={`like-btn-${news.id}`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleLike(news.id);
            }}
            className={`p-2 rounded-full cursor-pointer backdrop-blur-md shadow-md border transition-all duration-200 ${
              isLiked
                ? "bg-red-500 text-white border-red-500"
                : "bg-black/40 text-neutral-200 border-white/10 hover:bg-black/60"
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isLiked ? "fill-current" : ""}`} />
          </button>
          <button
            id={`bookmark-btn-${news.id}`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleBookmark(news.id);
            }}
            className={`p-2 rounded-full cursor-pointer backdrop-blur-md shadow-md border transition-all duration-200 ${
              isBookmarked
                ? "bg-red-600 text-white border-red-600"
                : "bg-black/40 text-neutral-200 border-white/10 hover:bg-black/60"
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? "fill-current" : ""}`} />
          </button>
        </div>
      </div>

      {/* Card Content */}
      <div className="flex-1 flex flex-col p-5">
        {/* Meta Row */}
        <div className="flex items-center gap-3 text-xs text-neutral-400 dark:text-neutral-500 mb-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <User className="w-3.5 h-3.5 text-red-500 flex-shrink-0" />
            <span className="truncate">{news.author}</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <Calendar className="w-3.5 h-3.5" />
            <span>{news.date}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-neutral-800 dark:text-neutral-100 group-hover:text-red-500 dark:group-hover:text-red-400 transition-colors duration-200 line-clamp-2 leading-snug mb-2">
          <Link to={`/news/${news.id}`} className="hover:underline focus:outline-none">
            {news.title}
          </Link>
        </h3>

        {/* Description */}
        <p className="text-sm text-neutral-500 dark:text-neutral-400 line-clamp-3 mb-5 leading-relaxed flex-1">
          {news.description}
        </p>

        {/* Divider */}
        <div className="border-t border-neutral-100 dark:border-neutral-800/80 pt-4 mt-auto flex items-center justify-between">
          <span className="text-xs font-medium text-neutral-400 dark:text-neutral-500">
            {news.readTime}
          </span>
          <Link
            id={`read-more-link-${news.id}`}
            to={`/news/${news.id}`}
            className="flex items-center gap-1.5 text-xs font-bold text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition-colors group/btn"
          >
            <span>Read More</span>
            <ArrowRight className="w-3.5 h-3.5 transform group-hover/btn:translate-x-1.5 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

export default NewsCard;
