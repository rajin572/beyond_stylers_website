"use client";
import { useState, useEffect } from "react";
import { IStylist } from "@/types";

const STORAGE_KEY = "bsw_favorites";

const read = (): IStylist[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as IStylist[]) : [];
  } catch {
    return [];
  }
};

const write = (items: IStylist[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
};

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<IStylist[]>([]);

  // Hydrate from localStorage after mount (SSR-safe: localStorage not available on server)
  useEffect(() => {
    setFavorites(read());
  }, []);

  const toggleFavorite = (stylist: IStylist) => {
    setFavorites((prev) => {
      const exists = prev.some((f) => f._id === stylist._id);
      const updated = exists
        ? prev.filter((f) => f._id !== stylist._id)
        : [...prev, stylist];
      write(updated);
      return updated;
    });
  };

  const isFavorite = (id: string) => favorites.some((f) => f._id === id);

  return { favorites, toggleFavorite, isFavorite };
};
