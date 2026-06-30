import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { newsData, NewsItem, Comment } from "../data/news";
import { useAuth } from "../context/AuthContext";
import { LoadingSkeleton } from "../components/LoadingSkeleton";
import {
  Heart,
  Bookmark,
  Share2,
  Send,
  Calendar,
  User,
  Clock,
  ArrowLeft,
  ThumbsUp,
  Twitter,
  Facebook,
  Linkedin,
  Link2,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const NewsDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    user,
    likedArticles,
    bookmarkedArticles,
    customComments,
    toggleLike,
    toggleBookmark,
    addComment,
  } = useAuth();

  const [news, setNews] = useState<NewsItem | null>(null);
  const [commentInput, setCommentInput] = useState("");
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load article details and simulate transitions
  useEffect(() => {
    setLoading(true);
    const item = newsData.find((n) => n.id === id);
    if (item) {
      setNews(item);
    } else {
      setNews(null);
    }

    const timer = setTimeout(() => {
      setLoading(false);
    }, 450);

    // Scroll to top when changing articles
    window.scrollTo({ top: 0, behavior: "instant" });

    return () => clearTimeout(timer);
  }, [id]);

  if (loading) {
    return <LoadingSkeleton type="detail" />;
  }

  if (!news) {
    return (
      <div className="max-w-md mx-auto text-center py-20 px-4 space-y-4">
        <h2 className="text-2xl font-bold text-neutral-800 dark:text-neutral-200">
          Article Not Found
        </h2>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          The news report you are attempting to view does not exist or has been archived.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-lg shadow-red-500/10 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Newsroom</span>
        </Link>
      </div>
    );
  }

  // Get active states from AuthContext
  const isLiked = likedArticles.includes(news.id);
  const isBookmarked = bookmarkedArticles.includes(news.id);

  // Combine default comments in JSON and custom comments in AuthContext
  const articleCustomComments = customComments[news.id] || [];
  const allComments: Comment[] = [...articleCustomComments, ...news.comments];

  // Get related news from same category (excluding current news)
  const relatedNews = newsData
    .filter((item) => item.category === news.category && item.id !== news.id)
    .slice(0, 3);

  // Fallback related news if category is empty
  const finalRelated =
    relatedNews.length > 0
      ? relatedNews
      : newsData.filter((item) => item.id !== news.id).slice(0, 3);

  const handleShareCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;

    addComment(news.id, commentInput.trim());
    setCommentInput("");
  };

  return (
    <div id="news-detail-container" className="max-w-4xl mx-auto py-6 space-y-8">
      {/* Back Button */}
      <button
        id="detail-back-btn"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-xs font-bold text-neutral-500 hover:text-red-600 transition-colors cursor-pointer group"
      >
        <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
        <span>Return to Feed</span>
      </button>

      {/* Main Article Block */}
      <article className="space-y-6">
        {/* Header Metadata */}
        <div className="space-y-3">
          <span className="inline-block bg-gradient-to-r from-red-600 to-red-800 text-white font-black text-xs tracking-wider uppercase px-4 py-1.5 rounded-full shadow-lg">
            {news.category}
          </span>
          <h1 className="text-2xl md:text-4xl font-black text-neutral-800 dark:text-neutral-100 tracking-tight leading-tight">
            {news.title}
          </h1>

          {/* Author/Date Row */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-400 dark:text-neutral-500 pt-2 border-b border-neutral-100 dark:border-neutral-900 pb-4">
            <div className="flex items-center gap-2">
              <img
                src={news.authorAvatar}
                alt={news.author}
                referrerPolicy="no-referrer"
                className="w-8 h-8 rounded-full border border-red-500/10 object-cover"
              />
              <span className="font-bold text-neutral-700 dark:text-neutral-300">
                {news.author}
              </span>
            </div>
            <span className="text-neutral-300 dark:text-neutral-800 hidden sm:block">|</span>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-neutral-400 dark:text-neutral-600" />
              <span>{news.date}</span>
            </div>
            <span className="text-neutral-300 dark:text-neutral-800 hidden sm:block">|</span>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-neutral-400 dark:text-neutral-600" />
              <span>{news.readTime}</span>
            </div>
          </div>
        </div>

        {/* Action Row: Likes, Bookmarks & share */}
        <div className="flex items-center justify-between py-2 border-b border-neutral-100 dark:border-neutral-900">
          <div className="flex items-center gap-4">
            {/* Likes */}
            <button
              id="detail-like-btn"
              onClick={() => toggleLike(news.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-bold transition-all cursor-pointer ${
                isLiked
                  ? "bg-red-500 text-white border-red-500 shadow-md shadow-red-500/10"
                  : "bg-neutral-50 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-300 border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800"
              }`}
            >
              <Heart className={`w-4 h-4 ${isLiked ? "fill-current" : ""}`} />
              <span>{isLiked ? news.likes + 1 : news.likes} Likes</span>
            </button>

            {/* Bookmarks */}
            <button
              id="detail-bookmark-btn"
              onClick={() => toggleBookmark(news.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-bold transition-all cursor-pointer ${
                isBookmarked
                  ? "bg-red-600 text-white border-red-600 shadow-md shadow-red-600/10"
                  : "bg-neutral-50 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-300 border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800"
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? "fill-current" : ""}`} />
              <span>{isBookmarked ? "Bookmarked" : "Save Bookmark"}</span>
            </button>
          </div>

          {/* Social Share Group */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-neutral-400 dark:text-neutral-500 font-bold hidden sm:block">
              Share:
            </span>
            <div className="flex gap-1.5">
              <button
                onClick={() => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(news.title)}`)}
                className="p-2 rounded-full bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-red-500 hover:text-white dark:hover:text-white transition-colors cursor-pointer"
                title="Share on X"
              >
                <Twitter className="w-3.5 h-3.5 text-neutral-500 hover:text-red-500 dark:text-neutral-400" />
              </button>
              <button
                onClick={() => window.open(`https://facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`)}
                className="p-2 rounded-full bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-red-500 hover:text-white dark:hover:text-white transition-colors cursor-pointer"
                title="Share on Facebook"
              >
                <Facebook className="w-3.5 h-3.5 text-neutral-500 hover:text-red-500 dark:text-neutral-400" />
              </button>
              <button
                onClick={() => window.open(`https://linkedin.com/shareArticle?title=${encodeURIComponent(news.title)}`)}
                className="p-2 rounded-full bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-red-500 hover:text-white dark:hover:text-white transition-colors cursor-pointer"
                title="Share on LinkedIn"
              >
                <Linkedin className="w-3.5 h-3.5 text-neutral-500 hover:text-red-500 dark:text-neutral-400" />
              </button>
              <button
                onClick={handleShareCopy}
                className="p-2 rounded-full bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-red-500 hover:text-white dark:hover:text-white transition-colors cursor-pointer relative"
                title="Copy Link"
              >
                <Link2 className="w-3.5 h-3.5 text-neutral-500 hover:text-red-500 dark:text-neutral-400" />
                <AnimatePresence>
                  {copied && (
                    <motion.span
                      initial={{ opacity: 0, y: 10, scale: 0.8 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] py-1 px-2.5 rounded-md whitespace-nowrap font-bold shadow-lg"
                    >
                      Link Copied!
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>

        {/* Large Banner Image */}
        <div className="relative rounded-3xl overflow-hidden aspect-video bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-800 shadow-xl">
          <img
            src={news.image}
            alt={news.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Article content paragraphs */}
        <div className="prose dark:prose-invert max-w-none pt-4 space-y-6">
          {news.content.map((para, idx) => (
            <p
              key={idx}
              className="text-neutral-700 dark:text-neutral-300 text-sm md:text-base leading-relaxed md:leading-loose font-medium"
            >
              {para}
            </p>
          ))}
        </div>

        {/* Tags Block */}
        <div className="flex flex-wrap gap-2 pt-6">
          {news.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-bold text-neutral-500 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 px-3 py-1.5 rounded-lg"
            >
              #{tag}
            </span>
          ))}
        </div>
      </article>

      {/* Related News Section */}
      <section className="pt-8 border-t border-neutral-100 dark:border-neutral-900">
        <h3 className="text-lg font-black text-neutral-800 dark:text-neutral-100 uppercase tracking-wider mb-6">
          Related Coverage
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {finalRelated.map((item) => (
            <Link
              key={item.id}
              to={`/news/${item.id}`}
              className="group flex flex-col gap-3 rounded-2xl overflow-hidden border border-neutral-100 dark:border-neutral-800 bg-white/40 dark:bg-neutral-900/40 p-3 shadow hover:shadow-lg transition-all duration-200"
            >
              <div className="aspect-video overflow-hidden rounded-xl bg-neutral-100 dark:bg-neutral-800 relative">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-red-500 uppercase tracking-widest block">
                  {item.category}
                </span>
                <h4 className="text-xs font-bold text-neutral-800 dark:text-neutral-200 line-clamp-2 leading-snug group-hover:text-red-500 transition-colors">
                  {item.title}
                </h4>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Remarks/Comments Section */}
      <section className="pt-8 border-t border-neutral-100 dark:border-neutral-900 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-black text-neutral-800 dark:text-neutral-100 uppercase tracking-wider">
            Discussion Board ({allComments.length})
          </h3>
        </div>

        {/* Comment typing input form */}
        <form onSubmit={handleCommentSubmit} className="flex gap-3 items-start">
          <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 border border-neutral-200 bg-neutral-100">
            <img
              src={user ? user.avatar : "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80"}
              alt="Avatar"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 space-y-2">
            <textarea
              id="comment-input-area"
              value={commentInput}
              onChange={(e) => setCommentInput(e.target.value)}
              placeholder={user ? "Write your respectful remark..." : "Please login to write a remark..."}
              disabled={!user}
              rows={3}
              className="w-full px-4 py-3 text-sm rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 text-neutral-800 dark:text-neutral-100 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all resize-none disabled:opacity-60 disabled:cursor-not-allowed"
            />
            {user ? (
              <button
                id="comment-submit-btn"
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-500 rounded-full shadow cursor-pointer transition-all focus:outline-none"
              >
                <Send className="w-3 h-3" />
                <span>Post Remark</span>
              </button>
            ) : (
              <p className="text-xs text-neutral-400 dark:text-neutral-500 font-medium">
                You must{" "}
                <Link to="/login" className="font-bold text-red-500 hover:underline">
                  sign in
                </Link>{" "}
                to participate in the comments.
              </p>
            )}
          </div>
        </form>

        {/* Comments Feed List */}
        <div className="space-y-4 pt-4">
          {allComments.length > 0 ? (
            allComments.map((comment, index) => (
              <div
                key={comment.id}
                id={`comment-item-${comment.id}`}
                className="flex gap-3 p-4 rounded-2xl border border-neutral-100 dark:border-neutral-900/60 bg-white/40 dark:bg-neutral-950/40"
              >
                {/* Comment Avatar */}
                <img
                  src={comment.avatar}
                  alt={comment.user}
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-full object-cover border border-red-500/10 flex-shrink-0"
                />

                {/* Comment body */}
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-neutral-800 dark:text-neutral-200">
                      {comment.user}
                    </span>
                    <span className="text-[10px] text-neutral-400 dark:text-neutral-500">
                      {comment.date}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-medium">
                    {comment.text}
                  </p>

                  {/* Comment actions (likes) */}
                  <div className="pt-2 flex items-center gap-3">
                    <button className="flex items-center gap-1.5 text-[10px] font-bold text-neutral-400 hover:text-red-500 transition-colors focus:outline-none cursor-pointer">
                      <ThumbsUp className="w-3 h-3" />
                      <span>{comment.likes} Likes</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-6">
              <p className="text-xs text-neutral-400 dark:text-neutral-500">
                No remarks posted yet. Be the first to start the conversation!
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default NewsDetails;
