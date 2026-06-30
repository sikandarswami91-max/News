import React from "react";
import { Link } from "react-router-dom";
import { Globe, Shield, MessageCircle, Mail, Phone, MapPin, Twitter, Github, Youtube, Instagram } from "lucide-react";

interface FooterProps {
  onSelectCategory?: (category: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory }) => {
  const currentYear = new Date().getFullYear();

  const handleCatClick = (name: string) => {
    if (onSelectCategory) {
      onSelectCategory(name);
      // Scroll smoothly to latest news container
      const el = document.getElementById("latest-news-section");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer
      id="app-footer"
      className="bg-neutral-950 text-neutral-400 border-t border-neutral-800"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Column 1: Brand & About */}
          <div className="lg:col-span-2 space-y-4 flex flex-col items-center md:items-start text-center md:text-left">
            <Link to="/" className="inline-flex items-center gap-2 group">
              {/* Logo icon */}
              <div className="p-2 rounded-xl bg-gradient-to-r from-red-600 to-red-800 text-white font-black text-lg tracking-wider shadow-lg">
                NP
              </div>
              <span className="text-xl font-black text-white tracking-tight uppercase group-hover:text-red-500 transition-colors">
                News<span className="text-red-500">Portal</span>
              </span>
            </Link>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              Your source for global truths, investigative reports, and breakthrough innovations. Delivering trusted journalism with clean design and lightning-fast performance.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3 pt-2 justify-center md:justify-start">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full bg-neutral-900 border border-neutral-800 hover:border-red-500 hover:text-white transition-all cursor-pointer"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full bg-neutral-900 border border-neutral-800 hover:border-red-500 hover:text-white transition-all cursor-pointer"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full bg-neutral-900 border border-neutral-800 hover:border-red-500 hover:text-white transition-all cursor-pointer"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full bg-neutral-900 border border-neutral-800 hover:border-red-500 hover:text-white transition-all cursor-pointer"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Categories */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-l-2 border-red-500 pl-3">
              Categories
            </h4>
            <ul className="space-y-2 text-sm flex flex-col items-center md:items-start">
              {["Technology", "Sports", "Politics", "Business", "Entertainment", "Health", "Science"].map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => handleCatClick(cat)}
                    className="hover:text-red-500 transition-colors cursor-pointer text-center md:text-left focus:outline-none"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-l-2 border-red-500 pl-3">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm flex flex-col items-center md:items-start">
              <li>
                <Link to="/" className="hover:text-red-500 transition-colors">
                  Home Page
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-red-500 transition-colors">
                  Login Portals
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-red-500 transition-colors">
                  Join Membership
                </Link>
              </li>
              <li>
                <a href="#about" className="hover:text-red-500 transition-colors">
                  Editorial Team
                </a>
              </li>
              <li>
                <a href="#privacy" className="hover:text-red-500 transition-colors flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-neutral-500" />
                  <span>Privacy Policy</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact info */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-l-2 border-red-500 pl-3">
              Contact Us
            </h4>
            <ul className="space-y-3 text-sm text-neutral-400 flex flex-col items-center md:items-start">
              <li className="flex items-start gap-2 justify-center md:justify-start">
                <MapPin className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                <span>100 Parliament Street, New Delhi, India</span>
              </li>
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <Mail className="w-4 h-4 text-red-500 flex-shrink-0" />
                <span>editor@newsportal.com</span>
              </li>
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <Phone className="w-4 h-4 text-red-500 flex-shrink-0" />
                <span>+91 11 2345 6789</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-neutral-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-neutral-500 gap-4">
          <p>© {currentYear} NewsPortal Private Limited. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#terms" className="hover:underline hover:text-neutral-400">
              Terms of Use
            </a>
            <span>|</span>
            <a href="#privacy" className="hover:underline hover:text-neutral-400">
              Privacy Settings
            </a>
            <span>|</span>
            <a href="#rss" className="hover:underline hover:text-neutral-400 flex items-center gap-1">
              <Globe className="w-3 h-3" />
              <span>Global Editions</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
