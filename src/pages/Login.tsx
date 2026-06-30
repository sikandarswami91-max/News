import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, ShieldAlert, ArrowRight, Chrome, Github } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { motion, AnimatePresence } from "motion/react";

export const Login: React.FC = () => {
  const { login, user } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // Validation States
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Form validation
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
      setError("Password is required.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API latency
      await new Promise((resolve) => setTimeout(resolve, 800));
      const success = await login(email, password);

      if (success) {
        setIsSuccess(true);
        // Save login parameters if "Remember Me" is checked
        if (rememberMe) {
          localStorage.setItem("remembered-email", email);
        } else {
          localStorage.removeItem("remembered-email");
        }
        setTimeout(() => {
          navigate("/");
        }, 1000);
      } else {
        setError("Invalid email or password.");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOAuthLogin = async (provider: string) => {
    setIsSubmitting(true);
    setError("");
    try {
      await new Promise((resolve) => setTimeout(resolve, 600));
      await login(`${provider.toLowerCase()}@newsportal.com`, "oauth-dummy-pass");
      setIsSuccess(true);
      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch (err) {
      setError(`Failed to authenticate with ${provider}.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="login-page" className="min-h-[80vh] flex items-center justify-center py-12 px-4">
      {/* Background radial soft light blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-red-600/5 dark:bg-red-500/5 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 15 }}
        className="w-full max-w-md relative"
      >
        {/* Card glass outline wrapper */}
        <div className="rounded-3xl border border-neutral-200/60 dark:border-neutral-800/60 bg-white/60 dark:bg-neutral-900/40 backdrop-blur-xl p-8 shadow-2xl relative overflow-hidden">
          {/* Logo element inside card */}
          <div className="flex flex-col items-center text-center mb-8">
            <div className="p-3 rounded-2xl bg-gradient-to-r from-red-600 to-red-800 text-white font-black text-xl shadow-lg shadow-red-500/10 mb-3">
              NP
            </div>
            <h1 className="text-2xl font-black text-neutral-800 dark:text-neutral-100">
              Welcome back
            </h1>
            <p className="text-xs text-neutral-400 dark:text-neutral-500 mt-1">
              Log in to your account to save reports and post remarks
            </p>
          </div>

          <AnimatePresence mode="wait">
            {isSuccess ? (
              <motion.div
                key="success-state"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10 space-y-3"
              >
                <div className="inline-flex p-3 rounded-full bg-emerald-500/10 text-emerald-500 animate-bounce mb-2">
                  <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-neutral-800 dark:text-neutral-100">
                  Authentication Successful!
                </h3>
                <p className="text-xs text-neutral-400 dark:text-neutral-500">
                  Preparing your customized feed dashboard. Redirecting...
                </p>
              </motion.div>
            ) : (
              <motion.div key="form-state">
                {/* Form elements */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Error Notification */}
                  <AnimatePresence>
                    {error && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="p-3 bg-red-500/5 dark:bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-xs rounded-xl flex items-center gap-2 font-medium"
                      >
                        <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                        <span>{error}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Email */}
                  <div>
                    <label htmlFor="login-email" className="block text-xs font-bold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <input
                        id="login-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setError("");
                        }}
                        placeholder="editor@newsportal.com"
                        className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 text-neutral-800 dark:text-neutral-200 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
                      />
                      <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-neutral-400" />
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label htmlFor="login-password" className="text-xs font-bold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider">
                        Password
                      </label>
                      <button
                        type="button"
                        onClick={() => alert("Simulated password reset email sent!")}
                        className="text-[11px] font-bold text-red-500 hover:underline cursor-pointer focus:outline-none"
                      >
                        Forgot?
                      </button>
                    </div>
                    <div className="relative">
                      <input
                        id="login-password"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          setError("");
                        }}
                        placeholder="••••••••"
                        className="w-full pl-10 pr-10 py-2.5 text-sm rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 text-neutral-800 dark:text-neutral-200 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
                      />
                      <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-neutral-400" />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3.5 top-3.5 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300 focus:outline-none cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Remember Me */}
                  <div className="flex items-center justify-between pt-1">
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        id="remember-checkbox"
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="rounded border-neutral-300 dark:border-neutral-800 text-red-600 focus:ring-red-500 h-4 w-4"
                      />
                      <span className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                        Remember Me
                      </span>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    id="login-submit-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 text-white font-extrabold text-sm shadow-md shadow-red-500/10 focus:outline-none hover:shadow-lg hover:shadow-red-500/20 active:scale-98 transition-all disabled:opacity-50 disabled:pointer-events-none cursor-pointer mt-2"
                  >
                    <span>{isSubmitting ? "Verifying..." : "Secure Login"}</span>
                    {!isSubmitting && <ArrowRight className="w-4 h-4" />}
                  </button>
                </form>

                {/* Divider */}
                <div className="relative my-6 flex items-center justify-center">
                  <div className="absolute inset-0 border-t border-neutral-200 dark:border-neutral-800" />
                  <span className="relative bg-white dark:bg-neutral-900 px-3 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
                    Or sign in with
                  </span>
                </div>

                {/* OAuth buttons */}
                <div className="grid grid-cols-2 gap-3">
                  <button
                    id="oauth-google-btn"
                    onClick={() => handleOAuthLogin("Google")}
                    disabled={isSubmitting}
                    className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white/40 dark:bg-neutral-950/40 hover:bg-neutral-50 dark:hover:bg-neutral-900 text-xs font-bold text-neutral-700 dark:text-neutral-300 transition-colors focus:outline-none cursor-pointer"
                  >
                    <Chrome className="w-4 h-4 text-red-500" />
                    <span>Google</span>
                  </button>
                  <button
                    id="oauth-github-btn"
                    onClick={() => handleOAuthLogin("GitHub")}
                    disabled={isSubmitting}
                    className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white/40 dark:bg-neutral-950/40 hover:bg-neutral-50 dark:hover:bg-neutral-900 text-xs font-bold text-neutral-700 dark:text-neutral-300 transition-colors focus:outline-none cursor-pointer"
                  >
                    <Github className="w-4 h-4 text-neutral-800 dark:text-white" />
                    <span>GitHub</span>
                  </button>
                </div>

                {/* Register Link footer */}
                <p className="text-center text-xs text-neutral-500 dark:text-neutral-400 mt-8">
                  Don't have an account yet?{" "}
                  <Link
                    to="/register"
                    className="font-bold text-red-500 hover:underline hover:text-red-600"
                  >
                    Register membership
                  </Link>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
