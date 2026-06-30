import React, { useState } from "react";
import { Play, Eye, Clock, X } from "lucide-react";
import { videoNewsData, VideoNews } from "../data/news";
import { motion, AnimatePresence } from "motion/react";

export const Videos: React.FC = () => {
  const [activeVideo, setActiveVideo] = useState<VideoNews | null>(null);

  return (
    <section id="videos-section" className="py-12 border-t border-b border-neutral-200/50 dark:border-neutral-800/40">
      <div className="flex items-center justify-between mb-8">
        <div className="flex flex-col">
          <span className="text-[11px] font-bold tracking-widest uppercase text-red-500 mb-1">
            Media Hub
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-neutral-800 dark:text-neutral-100 tracking-tight">
            Popular News Broadcasts
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {videoNewsData.map((video) => (
          <motion.div
            key={video.id}
            id={`video-card-${video.id}`}
            whileHover={{ y: -6, scale: 1.02 }}
            onClick={() => setActiveVideo(video)}
            className="group relative rounded-2xl overflow-hidden cursor-pointer border border-neutral-200/50 dark:border-neutral-800/50 bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md shadow-lg"
          >
            {/* Aspect box */}
            <div className="relative aspect-video w-full overflow-hidden bg-neutral-950">
              <img
                src={video.thumbnail}
                alt={video.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {/* Tint overlay */}
              <div className="absolute inset-0 bg-neutral-950/20 group-hover:bg-neutral-950/45 transition-colors duration-300" />

              {/* Big Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  whileHover={{ scale: 1.15 }}
                  className="p-3.5 rounded-full bg-red-600 text-white shadow-xl shadow-red-500/20 group-hover:bg-red-500 transition-all duration-300 relative"
                >
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                  {/* Outer ripple */}
                  <span className="absolute inset-0 rounded-full border border-red-500 animate-ping opacity-75" />
                </motion.div>
              </div>

              {/* Duration badge */}
              <span className="absolute bottom-3 right-3 flex items-center gap-1 text-[10px] font-bold bg-black/60 backdrop-blur-md text-white px-2 py-1 rounded">
                <Clock className="w-3 h-3" />
                {video.duration}
              </span>
            </div>

            {/* Video Meta Info */}
            <div className="p-4">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[9px] font-bold uppercase tracking-wider text-red-500 bg-red-500/10 px-1.5 py-0.5 rounded">
                  {video.category}
                </span>
                <span className="flex items-center gap-1 text-[10px] text-neutral-400 dark:text-neutral-500">
                  <Eye className="w-3 h-3" />
                  {video.views}
                </span>
              </div>
              <h3 className="text-sm font-bold text-neutral-800 dark:text-neutral-100 group-hover:text-red-500 dark:group-hover:text-red-400 transition-colors duration-200 line-clamp-2 leading-snug">
                {video.title}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Video Playback Lightbox Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            id="video-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-neutral-950/90 backdrop-blur-xl z-50 flex items-center justify-center p-4"
          >
            <button
              id="close-lightbox-btn"
              onClick={() => setActiveVideo(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="w-full max-w-4xl bg-neutral-900 rounded-3xl overflow-hidden shadow-2xl border border-white/10"
            >
              {/* Responsive Video Container */}
              <div className="relative aspect-video w-full bg-black">
                <video
                  src={activeVideo.videoUrl}
                  controls
                  autoPlay
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Video Title and description in modal */}
              <div className="p-6 bg-neutral-950 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-red-500 bg-red-500/20 px-2 py-0.5 rounded border border-red-500/20">
                    {activeVideo.category}
                  </span>
                  <span className="text-xs text-neutral-400">
                    {activeVideo.views}
                  </span>
                </div>
                <h3 className="text-lg md:text-xl font-bold tracking-tight text-neutral-100">
                  {activeVideo.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Videos;
