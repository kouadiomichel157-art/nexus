"use client";
import { useFavorites } from '@/context/FavoritesContext';

export default function Heart({ id, title }: { id: string; title: string }) {
    const { favorites, toggleFavorite } = useFavorites();
    return (
        <button type="button" className="coeur" aria-pressed={favorites.includes(id)} aria-label={`Garder ${title} en favori`} onClick={() => toggleFavorite(id)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M12 20.300 4.600 13a4.900 4.900 0 0 1 0-7 4.900 4.900 0 0 1 6.900 0l.5.500.5-.500a4.900 4.900 0 0 1 6.900 0 4.900 4.900 0 0 1 0 7Z" /></svg>
        </button>
    );
}
