import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  Bell,
  ChevronDown,
  User,
  LogOut,
  Heart,
  Bookmark,
  Search,
  Send,
  Zap,
  CheckCircle2,
} from "lucide-react";
import { DarkModeToggle } from "./DarkModeToggle";
import { useAuth } from "../context/AuthContext";
import { newsData, NewsItem } from "../data/news";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  onSelectCategory?: (category: string) => void;
  selectedCategory?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onSelectCategory,
  selectedCategory = "All",
}) => {
  const { user, logout, bookmarkedArticles, likedArticles } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [bellDropdownOpen, setBellDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Search Overlay State
  const [searchOverlayOpen, setSearchOverlayOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<NewsItem[]>([]);

  // Contact Modal State
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);
  const [contactError, setContactError] = useState("");

  // Live Date string for the header
  const formattedDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Monitor scroll for glassmorphism adjustment
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdowns/drawers on route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setProfileDropdownOpen(false);
    setBellDropdownOpen(false);
    setSearchOverlayOpen(false);
  }, [location.pathname]);

  // Sync search overlay dynamic query filtering
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setSearchResults([]);
      return;
    }
    const q = searchQuery.toLowerCase();
    const filtered = newsData.filter((item) => {
      return (
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        item.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
    setSearchResults(filtered);
  }, [searchQuery]);

  const handleCategoryClick = (cat: string) => {
    if (onSelectCategory) {
      onSelectCategory(cat);
    }
    setMobileMenuOpen(false);

    // If not on Home page, navigate Home first
    if (location.pathname !== "/") {
      navigate(`/?category=${cat}`);
    } else {
      const el = document.getElementById("latest-news-section");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactError("");

    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      setContactError("Please fill out all fields.");
      return;
    }

    setContactSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setContactSuccess(true);
      setContactName("");
      setContactEmail("");
      setContactMessage("");
    } catch (err) {
      setContactError("Something went wrong. Please try again.");
    } finally {
      setContactSubmitting(false);
    }
  };

  // Nav categories mapped exactly to the required list
  const navLinks = [
    { label: "Home", cat: "All" },
    { label: "India", cat: "India" },
    { label: "World", cat: "World" },
    { label: "Politics", cat: "Politics" },
    { label: "Business", cat: "Business" },
    { label: "Technology", cat: "Technology" },
    { label: "Sports", cat: "Sports" },
    { label: "Entertainment", cat: "Entertainment" },
    { label: "Contact", isContact: true },
  ];

  return (
    <header
      id="main-header"
      className="sticky top-0 z-40 w-full flex flex-col transition-all duration-300"
    >
      {/* 1. Top Advertisement Strip with a red-to-blue gradient */}
      <div className="w-full bg-gradient-to-r from-[#C8102E] via-[#0A43B8] to-[#0A43B8] text-white py-1.5 px-4 text-xs font-bold tracking-wider relative overflow-hidden flex items-center justify-between select-none shadow-sm">
        <div className="flex items-center gap-3 w-full md:w-auto overflow-hidden">
          <span className="bg-white/20 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest shrink-0 animate-pulse">
            Exclusive Offer
          </span>
          <p className="text-[10px] md:text-xs truncate uppercase tracking-widest text-neutral-100">
            📰 SUBSCRIBE TODAY FOR UNLIMITED ACCESS TO EXCLUSIVE INVESTIGATIVE JOURNALISM AT 75% OFF
          </p>
        </div>
        <div className="hidden md:flex items-center gap-4 text-[10px] uppercase font-bold tracking-widest shrink-0">
          <span className="opacity-90 border-r border-white/20 pr-4">{formattedDate}</span>
          <button
            onClick={() => setContactModalOpen(true)}
            className="bg-white text-[#0A43B8] hover:text-[#C8102E] hover:scale-105 active:scale-95 px-3 py-1 rounded font-black text-[9px] uppercase tracking-wider shadow-sm transition-all cursor-pointer focus:outline-none"
          >
            Subscribe
          </button>
        </div>
      </div>

      {/* 2. Main Header with white background (#FFFFFF) */}
      <div className="w-full bg-[#FFFFFF] border-b border-neutral-200/80 shadow-md">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between h-16 md:h-20 gap-4">
            
            {/* Left Side: Brand Logo */}
            <div className="flex items-center gap-6">
              <Link
                to="/"
                onClick={() => handleCategoryClick("All")}
                className="flex items-center gap-2.5 group flex-shrink-0"
              >
                {/* Logo Badge in Red (#C8102E) */}
                <motion.div
                  whileHover={{ rotate: -3, scale: 1.05 }}
                  className="px-3 py-1.5 rounded-lg bg-[#C8102E] text-white font-black text-sm md:text-base tracking-widest shadow-md shadow-[#C8102E]/20"
                >
                  NP
                </motion.div>
                <div className="flex flex-col">
                  <span className="text-sm md:text-base font-black text-[#111111] tracking-tighter uppercase leading-none">
                    NEWS
                    <span className="text-[#0A43B8]">PORTAL</span>
                  </span>
                  <span className="text-[9px] text-neutral-400 font-bold uppercase tracking-widest leading-none mt-0.5">
                    Truth &amp; Integrity
                  </span>
                </div>
              </Link>
            </div>

            {/* Center Links: Desktop Navigation Links with smooth hover */}
            <nav className="hidden lg:flex items-center gap-4 xl:gap-6 select-none">
              {navLinks.map((item) => {
                if (item.isContact) {
                  return (
                    <button
                      key="nav-contact"
                      id="nav-link-contact"
                      onClick={() => setContactModalOpen(true)}
                      className="text-[#111111] hover:text-[#0A43B8] font-black transition-all duration-200 text-xs tracking-wider uppercase relative py-2 cursor-pointer focus:outline-none"
                    >
                      Contact
                    </button>
                  );
                }

                const isActive = selectedCategory === item.cat;
                return (
                  <button
                    key={item.label}
                    id={`nav-link-${item.label}`}
                    onClick={() => handleCategoryClick(item.cat || "All")}
                    className={`text-xs font-black tracking-wider uppercase relative py-2 transition-all duration-200 cursor-pointer focus:outline-none ${
                      isActive
                        ? "text-[#0A43B8] after:absolute after:bottom-0 after:left-1 after:right-1 after:h-[3px] after:bg-gradient-to-r after:from-[#C8102E] after:to-[#0A43B8] after:rounded-full after:shadow-[0_0_4px_rgba(200,16,46,0.3)]"
                        : "text-[#111111] hover:text-[#0A43B8]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Right Side Controls */}
            <div className="flex items-center gap-2">
              
              {/* Search Icon button */}
              <button
                id="header-search-btn"
                onClick={() => setSearchOverlayOpen(true)}
                className="p-2 rounded-full cursor-pointer hover:bg-neutral-100 text-[#111111] hover:text-[#0A43B8] transition-all duration-200 focus:outline-none"
                title="Search news..."
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Dark Mode Toggle */}
              <DarkModeToggle />

              {/* Notification Bell */}
              <div className="relative">
                <button
                  id="notification-bell-btn"
                  onClick={() => {
                    setBellDropdownOpen(!bellDropdownOpen);
                    setProfileDropdownOpen(false);
                  }}
                  className="p-2 rounded-full cursor-pointer hover:bg-neutral-100 text-[#111111] hover:text-[#0A43B8] transition-all duration-200 relative focus:outline-none"
                  aria-label="Notifications"
                >
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#C8102E] rounded-full border border-white animate-pulse" />
                </button>

                <AnimatePresence>
                  {bellDropdownOpen && (
                    <motion.div
                      id="notification-dropdown"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-3 w-80 rounded-2xl border border-neutral-200 bg-white shadow-2xl z-50 overflow-hidden text-left"
                    >
                      <div className="p-4 border-b border-neutral-100 flex justify-between items-center">
                        <span className="font-extrabold text-sm text-[#111111]">
                          Recent Broadcasts
                        </span>
                        <span className="text-[10px] font-black text-[#C8102E] uppercase">
                          2 New
                        </span>
                      </div>
                      <div className="divide-y divide-neutral-100 max-h-64 overflow-y-auto">
                        <div className="p-4 hover:bg-neutral-50 cursor-pointer transition-colors">
                          <span className="text-[9px] font-black text-[#C8102E] uppercase tracking-widest block mb-1">
                            India Space
                          </span>
                          <p className="text-xs font-bold text-neutral-800 line-clamp-1">
                            ISRO launched Chandrayaan-4 lunar rocket!
                          </p>
                          <span className="text-[10px] text-neutral-400 block mt-1">
                            Just now
                          </span>
                        </div>
                        <div className="p-4 hover:bg-neutral-50 cursor-pointer transition-colors">
                          <span className="text-[9px] font-black text-[#0A43B8] uppercase tracking-widest block mb-1">
                            Technology
                          </span>
                          <p className="text-xs font-bold text-neutral-800 line-clamp-1">
                            Quantum coherence breakthrough in laboratory!
                          </p>
                          <span className="text-[10px] text-neutral-400 block mt-1">
                            3 hours ago
                          </span>
                        </div>
                      </div>
                      <div className="p-3 bg-neutral-50 text-center border-t border-neutral-100">
                        <button className="text-xs font-black text-[#0A43B8] hover:underline cursor-pointer focus:outline-none">
                          Clear all alerts
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Profile / Auth Button */}
              {user ? (
                <div className="relative">
                  <button
                    id="profile-dropdown-btn"
                    onClick={() => {
                      setProfileDropdownOpen(!profileDropdownOpen);
                      setBellDropdownOpen(false);
                    }}
                    className="flex items-center gap-1.5 focus:outline-none cursor-pointer"
                  >
                    <div className="relative">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        referrerPolicy="no-referrer"
                        className="w-8 h-8 rounded-full border-2 border-[#C8102E]/80 hover:border-[#C8102E] transition-colors object-cover"
                      />
                      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white animate-pulse" />
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 text-neutral-500 hidden md:block" />
                  </button>

                  <AnimatePresence>
                    {profileDropdownOpen && (
                      <motion.div
                        id="profile-dropdown-menu"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute right-0 mt-3 w-64 rounded-2xl border border-neutral-200 bg-white shadow-2xl z-50 overflow-hidden text-left"
                      >
                        {/* User Header */}
                        <div className="p-4 bg-neutral-50 border-b border-neutral-100 flex items-center gap-3">
                          <img
                            src={user.avatar}
                            alt={user.name}
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 rounded-full object-cover border border-[#C8102E]/20"
                          />
                          <div className="min-w-0">
                            <h4 className="text-sm font-black text-[#111111] truncate">
                              {user.name}
                            </h4>
                            <span className="text-xs text-neutral-500 block truncate">
                              @{user.username}
                            </span>
                          </div>
                        </div>

                        {/* Items */}
                        <div className="p-2 space-y-1">
                          <div className="px-3 py-1.5 text-[10px] font-black text-[#C8102E] uppercase tracking-widest">
                            Activity Logs
                          </div>
                          <div className="flex items-center justify-between px-3 py-2 text-xs rounded-xl text-neutral-700">
                            <span className="flex items-center gap-2">
                              <Bookmark className="w-3.5 h-3.5 text-[#C8102E]" />
                              <span>Saved Bookmarks</span>
                            </span>
                            <span className="bg-[#C8102E]/10 text-[#C8102E] font-black px-2 py-0.5 rounded text-[10px]">
                              {bookmarkedArticles.length}
                            </span>
                          </div>
                          <div className="flex items-center justify-between px-3 py-2 text-xs rounded-xl text-neutral-700">
                            <span className="flex items-center gap-2">
                              <Heart className="w-3.5 h-3.5 text-[#C8102E]" />
                              <span>Liked Stories</span>
                            </span>
                            <span className="bg-[#C8102E]/10 text-[#C8102E] font-black px-2 py-0.5 rounded text-[10px]">
                              {likedArticles.length}
                            </span>
                          </div>
                          <button
                            id="nav-logout-btn"
                            onClick={() => {
                              logout();
                              setProfileDropdownOpen(false);
                            }}
                            className="w-full text-left flex items-center gap-2 px-3 py-2 text-xs rounded-xl text-[#C8102E] hover:bg-neutral-50 cursor-pointer font-bold transition-all focus:outline-none"
                          >
                            <LogOut className="w-3.5 h-3.5" />
                            <span>Logout Membership</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  id="nav-login-btn"
                  to="/login"
                  className="px-4 py-2 text-xs font-black text-white bg-[#C8102E] hover:bg-[#a00c24] rounded-lg transition-all shadow-md shadow-[#C8102E]/20 flex items-center gap-1.5 hover:scale-105 active:scale-95"
                >
                  <User className="w-3.5 h-3.5 text-white" />
                  <span className="hidden sm:inline">Join / Login</span>
                  <span className="sm:hidden">Login</span>
                </Link>
              )}

              {/* Mobile Menu Hamburger Toggle on the right */}
              <button
                id="mobile-menu-toggle-btn"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-full cursor-pointer hover:bg-neutral-100 text-[#111111] hover:text-[#0A43B8] lg:hidden focus:outline-none transition-colors"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Mobile Menu Drawer (Staggers Down with white bg) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-neutral-200 bg-white overflow-hidden shadow-2xl"
          >
            <div className="p-4 space-y-4">
              <div className="space-y-1">
                <span className="block text-[10px] font-black text-[#C8102E] uppercase tracking-widest px-3 mb-2">
                  Channels
                </span>
                {navLinks.map((item) => {
                  if (item.isContact) {
                    return (
                      <button
                        key="mob-contact"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setContactModalOpen(true);
                        }}
                        className="w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider text-[#111111] hover:text-[#0A43B8] hover:bg-neutral-50 transition-all cursor-pointer block focus:outline-none"
                      >
                        Contact Us
                      </button>
                    );
                  }

                  const isActive = selectedCategory === item.cat;
                  return (
                    <button
                      key={item.label}
                      onClick={() => handleCategoryClick(item.cat || "All")}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer block focus:outline-none ${
                        isActive
                          ? "bg-gradient-to-r from-[#C8102E] to-[#0A43B8] text-white shadow-lg"
                          : "text-[#111111] hover:text-[#0A43B8] hover:bg-neutral-50"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. Breaking News Ticker directly below header menu */}
      <div className="w-full bg-[#C8102E] h-10 border-t border-b border-neutral-200/20 flex items-stretch overflow-hidden select-none">
        {/* Black left section (#111111) with yellow lightning icon */}
        <div className="bg-[#111111] text-white px-4 md:px-6 h-full flex items-center gap-2 font-black text-xs uppercase tracking-widest shrink-0 z-10 shadow-[4px_0_12px_rgba(0,0,0,0.5)] relative">
          <Zap className="w-4 h-4 fill-yellow-400 text-yellow-400 animate-pulse shrink-0" />
          <span>BREAKING NEWS</span>
        </div>

        {/* Red scrolling news section (#C8102E) */}
        <div className="flex-1 overflow-hidden bg-[#C8102E] h-full flex items-center relative">
          <div className="flex whitespace-nowrap animate-marquee py-1">
            {newsData.map((item) => (
              <Link
                key={`ticker-${item.id}`}
                to={`/news/${item.id}`}
                className="mx-6 text-white hover:text-yellow-200 transition-colors text-xs md:text-sm font-bold flex items-center gap-2"
              >
                <span>🔥</span>
                <span>{item.title}</span>
              </Link>
            ))}
            {/* Duplicate to ensure seamless looping */}
            {newsData.map((item) => (
              <Link
                key={`ticker-dup-${item.id}`}
                to={`/news/${item.id}`}
                className="mx-6 text-white hover:text-yellow-200 transition-colors text-xs md:text-sm font-bold flex items-center gap-2"
              >
                <span>🔥</span>
                <span>{item.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* High-fidelity Search Overlay */}
      <AnimatePresence>
        {searchOverlayOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-xl z-50 p-6 md:p-12 overflow-y-auto text-left"
          >
            <div className="max-w-3xl mx-auto space-y-6">
              {/* Search Header */}
              <div className="flex items-center justify-between border-b border-red-950/40 pb-4">
                <h2 className="text-xl md:text-2xl font-black text-white uppercase tracking-wider">
                  Search Newsroom
                </h2>
                <button
                  onClick={() => {
                    setSearchOverlayOpen(false);
                    setSearchQuery("");
                    setSearchResults([]);
                  }}
                  className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-colors cursor-pointer focus:outline-none"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Input Bar */}
              <div className="relative">
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles by title, categories, authors..."
                  className="w-full bg-white/5 border border-red-900/30 rounded-2xl py-4 pl-12 pr-6 text-base md:text-lg text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#C8102E] focus:border-transparent transition-all"
                />
                <Search className="absolute left-4 top-5 w-6 h-6 text-[#C8102E]" />
              </div>

              {/* Dynamic Results */}
              <div className="space-y-4 pt-4">
                {searchResults.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {searchResults.map((item) => (
                      <Link
                        key={item.id}
                        to={`/news/${item.id}`}
                        onClick={() => {
                          setSearchOverlayOpen(false);
                          setSearchQuery("");
                          setSearchResults([]);
                        }}
                        className="flex gap-4 p-3 rounded-2xl border border-red-950/20 bg-white/5 hover:bg-white/10 transition-all duration-150 group"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-16 h-16 rounded-xl object-cover shrink-0 border border-red-950/30"
                        />
                        <div className="min-w-0 flex-1 flex flex-col justify-between">
                          <div>
                            <span className="text-[9px] font-bold text-[#C8102E] uppercase tracking-widest block mb-0.5">
                              {item.category}
                            </span>
                            <h4 className="text-xs md:text-sm font-bold text-white line-clamp-2 leading-snug group-hover:text-red-400 transition-colors">
                              {item.title}
                            </h4>
                          </div>
                          <span className="text-[10px] text-neutral-500">
                            {item.author} • {item.readTime}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : searchQuery.trim() !== "" ? (
                  <div className="text-center py-12 text-neutral-500 text-sm">
                    No articles match your criteria. Try different keywords.
                  </div>
                ) : (
                  <div className="text-center py-12 text-neutral-500 text-sm">
                    Type a query above to explore our breaking news vault...
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* High-fidelity Contact Us Modal */}
      <AnimatePresence>
        {contactModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 text-left"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white border border-neutral-200 rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-2xl relative overflow-hidden"
            >
              {/* Backlight blob */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#C8102E]/5 rounded-full blur-2xl pointer-events-none" />

              {/* Close Button */}
              <button
                onClick={() => {
                  setContactModalOpen(false);
                  setContactSuccess(false);
                  setContactError("");
                }}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-neutral-100 text-neutral-400 hover:text-neutral-600 transition-colors cursor-pointer focus:outline-none"
              >
                <X className="w-5 h-5" />
              </button>

              {contactSuccess ? (
                <div className="text-center py-8 space-y-4">
                  <div className="inline-flex p-3 rounded-full bg-emerald-500/10 text-emerald-500 animate-bounce">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-lg font-black text-[#111111] uppercase tracking-wider">
                    Transmission Successful
                  </h3>
                  <p className="text-xs text-neutral-500 leading-relaxed max-w-sm mx-auto">
                    Thank you! Your report has been securely routed to our editorial desk.
                    We will review and respond shortly if necessary.
                  </p>
                  <button
                    onClick={() => {
                      setContactModalOpen(false);
                      setContactSuccess(false);
                    }}
                    className="mt-4 px-6 py-2 rounded-full bg-gradient-to-r from-[#C8102E] to-[#0A43B8] text-white text-xs font-bold uppercase tracking-wider hover:scale-105 active:scale-95 cursor-pointer shadow-lg transition-all"
                  >
                    Close Window
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="border-b border-neutral-100 pb-4 mb-2">
                    <h3 className="text-lg font-black text-[#111111] uppercase tracking-wider">
                      Desk Transmission
                    </h3>
                    <p className="text-xs text-neutral-500 mt-1">
                      Report a tip, submit an inquiry, or request press credentials.
                    </p>
                  </div>

                  {contactError && (
                    <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-semibold">
                      {contactError}
                    </div>
                  )}

                  {/* Name Input */}
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Goutam Sikandar"
                      className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 text-xs text-[#111111] focus:outline-none focus:ring-1 focus:ring-[#0A43B8] transition-all placeholder-neutral-400"
                    />
                  </div>

                  {/* Email Input */}
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="sikandargoutam98@gmail.com"
                      className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 text-xs text-[#111111] focus:outline-none focus:ring-1 focus:ring-[#0A43B8] transition-all placeholder-neutral-400"
                    />
                  </div>

                  {/* Message Input */}
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1.5">
                      Inquiry / Report Body
                    </label>
                    <textarea
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="State your scoop or submission instructions here..."
                      rows={4}
                      className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 text-xs text-[#111111] focus:outline-none focus:ring-1 focus:ring-[#0A43B8] transition-all placeholder-neutral-400 resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={contactSubmitting}
                    className="w-full flex items-center justify-center gap-2 py-3 mt-4 rounded-xl bg-gradient-to-r from-[#C8102E] to-[#0A43B8] hover:scale-105 active:scale-95 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg focus:outline-none transition-all disabled:opacity-50 cursor-pointer"
                  >
                    <span>{contactSubmitting ? "Transmitting..." : "Transmit to Desk"}</span>
                    {!contactSubmitting && <Send className="w-3.5 h-3.5" />}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
