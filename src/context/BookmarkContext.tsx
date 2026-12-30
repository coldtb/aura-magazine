"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface BookmarkContextValue {
  bookmarks: string[];
  toggleBookmark: (slug: string) => void;
  isBookmarked: (slug: string) => boolean;
}

const BookmarkContext = createContext<BookmarkContextValue>({
  bookmarks: [],
  toggleBookmark: () => {},
  isBookmarked: () => false,
});

export function BookmarkProvider({ children }: { children: React.ReactNode }) {
  const [bookmarks, setBookmarks] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("aura_bookmarks");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setBookmarks(parsed);
      }
    } catch {
      // Ignore malformed storage
    }
  }, []);

  const toggleBookmark = (slug: string) => {
    setBookmarks((prev) => {
      const next = prev.includes(slug)
        ? prev.filter((item) => item !== slug)
        : [...prev, slug];
      window.localStorage.setItem("aura_bookmarks", JSON.stringify(next));
      return next;
    });
  };

  const isBookmarked = (slug: string) => bookmarks.includes(slug);

  return (
    <BookmarkContext.Provider value={{ bookmarks, toggleBookmark, isBookmarked }}>
      {children}
    </BookmarkContext.Provider>
  );
}

export function useBookmarks() {
  return useContext(BookmarkContext);
}
