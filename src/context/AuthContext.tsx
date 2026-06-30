import React, { createContext, useContext, useState, useEffect } from "react";

export interface User {
  name: string;
  username: string;
  email: string;
  avatar: string;
}

export interface CommentPayload {
  articleId: string;
  commentId: string;
  user: string;
  avatar: string;
  text: string;
  date: string;
}

interface AuthContextType {
  user: User | null;
  likedArticles: string[];
  bookmarkedArticles: string[];
  customComments: Record<string, any[]>; // Record of articleId -> comments array
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, username: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  toggleLike: (articleId: string) => void;
  toggleBookmark: (articleId: string) => void;
  addComment: (articleId: string, commentText: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem("news-user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [likedArticles, setLikedArticles] = useState<string[]>(() => {
    const saved = localStorage.getItem("news-likes");
    return saved ? JSON.parse(saved) : [];
  });

  const [bookmarkedArticles, setBookmarkedArticles] = useState<string[]>(() => {
    const saved = localStorage.getItem("news-bookmarks");
    return saved ? JSON.parse(saved) : [];
  });

  const [customComments, setCustomComments] = useState<Record<string, any[]>>(() => {
    const saved = localStorage.getItem("news-comments");
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("news-user", JSON.stringify(user));
    } else {
      localStorage.removeItem("news-user");
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem("news-likes", JSON.stringify(likedArticles));
  }, [likedArticles]);

  useEffect(() => {
    localStorage.setItem("news-bookmarks", JSON.stringify(bookmarkedArticles));
  }, [bookmarkedArticles]);

  useEffect(() => {
    localStorage.setItem("news-comments", JSON.stringify(customComments));
  }, [customComments]);

  const login = async (email: string, _: string): Promise<boolean> => {
    // Simulated mock login with any credentials (for testing ease!)
    // Extracts username from email
    const username = email.split("@")[0] || "user";
    const name = username.charAt(0).toUpperCase() + username.slice(1);
    const mockUser: User = {
      name,
      username,
      email,
      avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80`
    };
    setUser(mockUser);
    return true;
  };

  const register = async (name: string, username: string, email: string, _: string): Promise<boolean> => {
    const mockUser: User = {
      name,
      username,
      email,
      avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80`
    };
    setUser(mockUser);
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  const toggleLike = (articleId: string) => {
    setLikedArticles((prev) =>
      prev.includes(articleId) ? prev.filter((id) => id !== articleId) : [...prev, articleId]
    );
  };

  const toggleBookmark = (articleId: string) => {
    setBookmarkedArticles((prev) =>
      prev.includes(articleId) ? prev.filter((id) => id !== articleId) : [...prev, articleId]
    );
  };

  const addComment = (articleId: string, commentText: string) => {
    const newComment = {
      id: `custom-c-${Date.now()}`,
      user: user ? user.name : "Anonymous Reader",
      avatar: user ? user.avatar : "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
      text: commentText,
      date: "Just now",
      likes: 0,
    };

    setCustomComments((prev) => {
      const currentList = prev[articleId] || [];
      return {
        ...prev,
        [articleId]: [newComment, ...currentList],
      };
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        likedArticles,
        bookmarkedArticles,
        customComments,
        login,
        register,
        logout,
        toggleLike,
        toggleBookmark,
        addComment,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
