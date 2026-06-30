import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, User, ShieldAlert, ArrowRight, CheckCircle2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { motion, AnimatePresence } from "motion/react";

export const Register: React.FC = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);

  // Password Strength State
  const [strength, setStrength] = useState<{ score: number; text: string; color: string }>({
    score: 0,
    text: "Very Weak",
    color: "bg-neutral-200 dark:bg-neutral-800",
  });

  // Validation states
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Evaluate password strength
  useEffect(() => {
    if (!password) {
      setStrength({ score: 0, text: "Enter a password", color: "bg-neutral-200 dark:bg-neutral-800" });
      return;
    }

    let score = 0;
    if (password.length >= 6) score += 1;
    if (password.length >= 10) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    let text = "Weak";
    let color = "bg-red-500";

    if (score >= 4) {
      text = "Strong";
      color = "bg-emerald-500 animate-pulse";
    } else if (score >= 2) {
      text = "Medium";
      color = "bg-amber-500";
    }

    setStrength({ score, text, color });
  }, [password]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Form validations
    if (!fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!username.trim()) {
      setError("Please choose a unique username.");
      return;
    }
    if (!email) {
      setError("Email address is required.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!password) {
      setError("Please enter a password.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (!termsAccepted) {
      setError("You must accept the terms & conditions.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API latency
      await new Promise((resolve) => setTimeout(resolve, 800));
      const success = await register(fullName, username, email, password);

      if (success) {
        setIsSuccess(true);
        setTimeout(() => {
          navigate("/");
        }, 1200);
      } else {
        setError("Registration failed. Please check credentials.");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="register-page" className="min-h-[85vh] flex items-center justify-center py-12 px-4">
      {/* Background soft red glow blob */}
      <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] bg-red-600/5 dark:bg-red-500/5 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 15 }}
        className="w-full max-w-md"
      >
        <div className="rounded-3xl border border-neutral-200/60 dark:border-neutral-800/60 bg-white/60 dark:bg-neutral-900/40 backdrop-blur-xl p-8 shadow-2xl relative overflow-hidden">
          {/* Header */}
          <div className="flex flex-col items-center text-center mb-6">
            <div className="p-3 rounded-2xl bg-gradient-to-r from-red-600 to-red-800 text-white font-black text-xl shadow-lg shadow-red-500/10 mb-3">
              NP
            </div>
            <h1 className="text-2xl font-black text-neutral-800 dark:text-neutral-100">
              Create Membership
            </h1>
            <p className="text-xs text-neutral-400 dark:text-neutral-500 mt-1">
              Join our news portal to bookmark articles and post replies
            </p>
          </div>

          <AnimatePresence mode="wait">
            {isSuccess ? (
              <motion.div
                key="register-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10 space-y-3"
              >
                <div className="inline-flex p-3 rounded-full bg-emerald-500/10 text-emerald-500 animate-bounce mb-2">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-lg font-bold text-neutral-800 dark:text-neutral-100">
                  Account Activated!
                </h3>
                <p className="text-xs text-neutral-400 dark:text-neutral-500">
                  Welcome to NewsPortal! Logging you in automatically...
                </p>
              </motion.div>
            ) : (
              <motion.form key="register-form" onSubmit={handleSubmit} className="space-y-4">
                {/* Error messages */}
                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="p-3 bg-red-500/5 dark:bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-xs rounded-xl flex items-center gap-2 font-medium"
                    >
                      <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                      <span>{error}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Full Name */}
                <div>
                  <label htmlFor="reg-fullname" className="block text-xs font-bold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider mb-1.5">
                    Full Name
                  </label>
                  <div className="relative">
                    <input
                      id="reg-fullname"
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        setError("");
                      }}
                      placeholder="Jane Doe"
                      className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 text-neutral-800 dark:text-neutral-200 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
                    />
                    <User className="absolute left-3.5 top-2.5 w-4 h-4 text-neutral-400" />
                  </div>
                </div>

                {/* Username */}
                <div>
                  <label htmlFor="reg-username" className="block text-xs font-bold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider mb-1.5">
                    Username
                  </label>
                  <div className="relative">
                    <input
                      id="reg-username"
                      type="text"
                      value={username}
                      onChange={(e) => {
                        setUsername(e.target.value);
                        setError("");
                      }}
                      placeholder="janedoe"
                      className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 text-neutral-800 dark:text-neutral-200 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
                    />
                    <span className="absolute left-3.5 top-2 text-sm font-bold text-neutral-400">@</span>
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="reg-email" className="block text-xs font-bold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <input
                      id="reg-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setError("");
                      }}
                      placeholder="jane@example.com"
                      className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 text-neutral-800 dark:text-neutral-200 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
                    />
                    <Mail className="absolute left-3.5 top-2.5 w-4 h-4 text-neutral-400" />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label htmlFor="reg-password" className="block text-xs font-bold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider mb-1.5">
                    Choose Password
                  </label>
                  <div className="relative">
                    <input
                      id="reg-password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setError("");
                      }}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-10 py-2 text-sm rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 text-neutral-800 dark:text-neutral-200 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
                    />
                    <Lock className="absolute left-3.5 top-2.5 w-4 h-4 text-neutral-400" />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-2.5 text-neutral-400 hover:text-neutral-600 focus:outline-none cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Password Strength Indicator */}
                  {password && (
                    <div className="mt-2 space-y-1">
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="text-neutral-400">Password Strength:</span>
                        <span className="font-extrabold text-red-500 dark:text-red-400 uppercase tracking-wide">
                          {strength.text}
                        </span>
                      </div>
                      {/* Bar indicator */}
                      <div className="h-1.5 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${strength.color}`}
                          style={{ width: `${(strength.score / 5) * 100}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Confirm Password */}
                <div>
                  <label htmlFor="reg-confirm" className="block text-xs font-bold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider mb-1.5">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <input
                      id="reg-confirm"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        setError("");
                      }}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 text-neutral-800 dark:text-neutral-200 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
                    />
                    <Lock className="absolute left-3.5 top-2.5 w-4 h-4 text-neutral-400" />
                  </div>
                </div>

                {/* Terms and Conditions */}
                <div className="pt-1">
                  <label className="flex items-start gap-2.5 cursor-pointer select-none">
                    <input
                      id="terms-checkbox"
                      type="checkbox"
                      checked={termsAccepted}
                      onChange={(e) => setTermsAccepted(e.target.checked)}
                      className="rounded border-neutral-300 dark:border-neutral-800 text-red-600 focus:ring-red-500 h-4 w-4 mt-0.5"
                    />
                    <span className="text-xs text-neutral-500 dark:text-neutral-400 leading-normal">
                      I agree to the{" "}
                      <a href="#terms" className="font-bold text-red-500 hover:underline">
                        Terms of Service
                      </a>{" "}
                      and read the{" "}
                      <a href="#privacy" className="font-bold text-red-500 hover:underline">
                        Privacy Policy
                      </a>
                      .
                    </span>
                  </label>
                </div>

                {/* Submit button */}
                <button
                  id="register-submit-btn"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 text-white font-extrabold text-sm shadow-md shadow-red-500/10 focus:outline-none hover:shadow-lg active:scale-98 transition-all disabled:opacity-50 disabled:pointer-events-none cursor-pointer mt-3"
                >
                  <span>{isSubmitting ? "Creating Account..." : "Create Account"}</span>
                  {!isSubmitting && <ArrowRight className="w-4 h-4" />}
                </button>

                {/* Login link footer */}
                <p className="text-center text-xs text-neutral-500 dark:text-neutral-400 mt-6">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="font-bold text-red-500 hover:underline hover:text-red-600"
                  >
                    Login here
                  </Link>
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
