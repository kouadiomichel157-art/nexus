"use client";
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Product } from '@/lib/catalogue';
import ProductCard from '@/components/shop/ProductCard';

/** Les V-Bucks reçus tout de suite passent avant ceux à gagner, et les plus gros montants d’abord. */
const worth = (p: Product) => (p.quest ? 0 : p.vbucks ?? 0);
const TABS = [
    { id: 'vbucks', name: 'Avec V-Bucks', test: (p: Product) => !!p.vbucks, sort: (a: Product, b: Product) => worth(b) - worth(a) || (b.sold ?? 0) - (a.sold ?? 0) },
    { id: 'prix', name: 'Les moins chers', test: () => true, sort: (a: Product, b: Product) => a.price - b.price },
    { id: 'objets', name: 'Tenues et objets', test: (p: Product) => !p.vbucks, sort: (a: Product, b: Product) => (b.sold ?? 0) - (a.sold ?? 0) },
] as const;

export default function Fortnite({ products, size = 10 }: { products: Product[]; size?: number }) {
    const [tab, setTab] = useState<(typeof TABS)[number]>(TABS[0]);
    if (!products.length) return null;
    return (
        <section className="bloc cadre fortnite" aria-labelledby="titre-fortnite">
            <div className="bloc-tete">
                <h2 id="titre-fortnite">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/fortnite/logo.svg" alt="Fortnite" width={128} height={36} /></h2>
                <div className="pastilles" role="group" aria-label="Classer les packs">{TABS.map(t => <button key={t.id} type="button" aria-pressed={t === tab} onClick={() => setTab(t)}>{t.name}</button>)}</div>
                <Link href="/fortnite" className="lien">Tout Fortnite<ArrowRight aria-hidden="true" /></Link>
            </div>
            <ul className="grille">{products.filter(tab.test).sort(tab.sort).slice(0, size).map(p => <ProductCard key={p.id} product={p} square />)}</ul>
        </section>
    );
}
