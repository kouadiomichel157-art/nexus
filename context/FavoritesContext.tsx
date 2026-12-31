"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

const KEY = 'nexus_favoris';
const FavoritesContext = createContext<{ favorites: string[]; toggleFavorite: (id: string) => void }>({ favorites: [], toggleFavorite: () => { } });

/** Les favoris restent sur l'appareil : aucun compte n'est nécessaire. */
export function FavoritesProvider({ children }: { children: ReactNode }) {
    const [favorites, setFavorites] = useState<string[]>([]);
    useEffect(() => {
        try {
            const saved = JSON.parse(localStorage.getItem(KEY) ?? '[]');
            if (Array.isArray(saved)) setFavorites(saved.filter(x => typeof x === 'string'));
        } catch { /* rien d'enregistré */ }
    }, []);
    const toggleFavorite = (id: string) => setFavorites(current => {
        const next = current.includes(id) ? current.filter(x => x !== id) : [...current, id];
        try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* stockage refusé */ }
        return next;
    });
    return <FavoritesContext.Provider value={{ favorites, toggleFavorite }}>{children}</FavoritesContext.Provider>;
}
export const useFavorites = () => useContext(FavoritesContext);
