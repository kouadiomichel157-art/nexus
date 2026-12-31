"use client";
import { useEffect, useState } from 'react';
import type { Product } from '@/lib/catalogue';
import ProductCard from './ProductCard';
import Rail from './Rail';

const KEY = 'ghost_vus';
const read = (): string[] => { try { const v = JSON.parse(localStorage.getItem(KEY) ?? '[]'); return Array.isArray(v) ? v.filter(x => typeof x === 'string') : []; } catch { return []; } };

/** Les dernières fiches ouvertes sur cet appareil. `current` : la fiche en cours, notée mais pas répétée. */
export default function Recent({ products, current }: { products: Product[]; current?: string }) {
    const [slugs, setSlugs] = useState<string[]>([]);
    useEffect(() => {
        const before = read().filter(s => s !== current);
        setSlugs(before);
        if (current) try { localStorage.setItem(KEY, JSON.stringify([current, ...before].slice(0, 12))); } catch { /* stockage refusé */ }
    }, [current]);
    const list = slugs.flatMap(s => products.find(p => p.slug === s) ?? []);
    if (list.length < 2) return null;
    return (
        <section className="bloc cadre" aria-labelledby="titre-vus">
            <div className="bloc-tete"><h2 id="titre-vus">Vus récemment</h2></div>
            <Rail label="Vus récemment">{list.map(p => <ProductCard key={p.id} product={p} />)}</Rail>
        </section>
    );
}
