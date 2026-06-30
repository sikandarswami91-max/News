import React from "react";
import { Link } from "react-router-dom";
import { newsData } from "../data/news";
import { Flame, Eye } from "lucide-react";
import { motion } from "motion/react";

export const Trending: React.FC = () => {
  // Filter and sort items that have trendingRank
  const trendingItems = [...newsData]
    .filter((item) => item.trendingRank !== undefined)
    .sort((a, b) => (a.trendingRank || 0) - (b.trendingRank || 0));

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 20 },
    show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 100 } },
  };

  return (
    <div
      id="trending-sidebar"
      className="p-6 rounded-3xl border border-neutral-200/60 dark:border-neutral-800/60 bg-white/60 dark:bg-neutral-900/40 backdrop-blur-md shadow-xl"
    >
      <div className="flex items-center gap-2 mb-6 border-b border-neutral-100 dark:border-neutral-800 pb-4">
        <Flame className="w-5 h-5 text-red-500 animate-pulse" />
        <h3 className="text-lg font-bold text-neutral-800 dark:text-neutral-100 uppercase tracking-wide">
          Trending Headlines
        </h3>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="space-y-4"
      >
        {trendingItems.map((item, index) => {
          const rank = index + 1;
          const rankStr = rank < 10 ? `0${rank}` : `${rank}`;

          return (
            <motion.div
              key={item.id}
              variants={itemVariants}
              whileHover={{ x: 6 }}
              className="group flex gap-4 items-start py-2.5 border-b border-neutral-100/50 dark:border-neutral-800/30 last:border-0"
            >
              {/* Rank Badge */}
              <span className="text-2xl font-black italic tracking-tighter text-red-500/20 group-hover:text-red-500 transition-colors duration-300 select-none flex-shrink-0 w-8">
                {rankStr}
              </span>

              {/* Thumbnail */}
              <Link to={`/news/${item.id}`} className="block flex-shrink-0 relative overflow-hidden rounded-xl w-16 h-16 border border-neutral-100 dark:border-neutral-800">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </Link>

              {/* Details */}
              <div className="min-w-0 flex-1">
                <span className="text-[10px] font-bold text-red-500 uppercase tracking-widest">
                  {item.category}
                </span>
                <h4 className="text-sm font-semibold text-neutral-800 dark:text-neutral-200 group-hover:text-red-500 dark:group-hover:text-red-400 transition-colors duration-200 line-clamp-2 leading-snug">
                  <Link to={`/news/${item.id}`}>{item.title}</Link>
                </h4>
                <div className="flex items-center gap-2 text-[11px] text-neutral-400 dark:text-neutral-500 mt-1">
                  <Eye className="w-3.5 h-3.5 text-neutral-400 dark:text-neutral-600" />
                  <span>{(item.views / 1000).toFixed(1)}k reads</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};

export default Trending;
