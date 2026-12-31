"use client";
import { useState } from 'react';
import type { Database } from '@/utils/supabase/types';

export type ProductRow = Database['public']['Tables']['products']['Row'];

/** Choisir un produit : la liste reste visible et se filtre en tapant. */
export default function ProductPicker({ products, value, onChange }: { products: ProductRow[]; value: string; onChange: (id: string) => void }) {
    const [query, setQuery] = useState('');
    const list = products.filter(p => p.title.toLowerCase().includes(query.trim().toLowerCase()));
    return (
        <div className="grid gap-3">
            <label className="champ">Produit<input type="search" placeholder="Filtrer par titre" value={query} onChange={e => setQuery(e.target.value)} /></label>
            {list.length
                ? <fieldset className="choix"><legend className="cache">Produit concerné</legend>{list.map(p => <label key={p.id}><input type="radio" name="produit" value={p.id} checked={p.id === value} onChange={() => onChange(p.id)} /><span>{p.title}</span><span className="gris">{p.platform}</span></label>)}</fieldset>
                : <p className="gris">{products.length ? 'Aucun produit à ce nom.' : 'Le catalogue de la base est vide. Ajoutez d’abord un produit.'}</p>}
        </div>
    );
}
