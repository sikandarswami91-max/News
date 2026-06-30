import React, { useState } from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";

// Pages
import { Home } from "./pages/Home";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { NewsDetails } from "./pages/NewsDetails";

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen flex flex-col bg-neutral-50 dark:bg-neutral-950 text-neutral-800 dark:text-neutral-100 transition-colors duration-300">
            {/* Header / Navbar */}
            <Navbar
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />

            {/* Main Content Layout Container */}
            <main className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-8 py-6">
              <Routes>
                <Route
                  path="/"
                  element={
                    <Home
                      selectedCategory={selectedCategory}
                      setSelectedCategory={setSelectedCategory}
                    />
                  }
                />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/news/:id" element={<NewsDetails />} />
              </Routes>
            </main>

            {/* Shared Footer */}
            <Footer onSelectCategory={setSelectedCategory} />
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}
