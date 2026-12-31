"use client";
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { stars, type Product } from '@/lib/catalogue';
import ProductCard from '@/components/shop/ProductCard';

const year = (p: Product) => Number(p.released?.match(/\d{4}/)?.[0] ?? 0);
const TABS = [
    { id: 'ventes', name: 'Les plus vendus', sort: (a: Product, b: Product) => (b.sold ?? 0) - (a.sold ?? 0) },
    { id: 'notes', name: 'Les mieux notés', sort: (a: Product, b: Product) => stars(b) - stars(a) },
    { id: 'recents', name: 'Les plus récents', sort: (a: Product, b: Product) => year(b) - year(a) },
    { id: 'prix', name: 'Les moins chers', sort: (a: Product, b: Product) => a.price - b.price },
] as const;

export default function TopSales({ products, size = 10 }: { products: Product[]; size?: number }) {
    const [tab, setTab] = useState<(typeof TABS)[number]>(TABS[0]);
    const list = [...products].sort(tab.sort).slice(0, size);
    return (
        <section className="bloc cadre" aria-labelledby="titre-top">
            <div className="bloc-tete">
                <h2 id="titre-top">Les jeux du moment</h2>
                <div className="pastilles" role="group" aria-label="Classer les jeux">{TABS.map(t => <button key={t.id} type="button" aria-pressed={t === tab} onClick={() => setTab(t)}>{t.name}</button>)}</div>
                <Link href="/jeux" className="lien">Tous les jeux<ArrowRight aria-hidden="true" /></Link>
            </div>
            <ul className="grille">{list.map(p => <ProductCard key={p.id} product={p} />)}</ul>
        </section>
    );
}
