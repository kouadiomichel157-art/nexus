"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import type { Product } from '@/lib/catalogue';
import ProductCard from '@/components/shop/ProductCard';
import Rail from '@/components/shop/Rail';

export function Countdown({ end }: { end: number }) {
    const router = useRouter();
    const [left, setLeft] = useState<number | null>(null);
    useEffect(() => {
        let done = false;
        const tick = () => {
            const s = Math.max(0, Math.floor((end - Date.now()) / 1000));
            setLeft(s);
            if (!s && !done) { done = true; setTimeout(() => router.refresh(), 2000); }
        };
        tick();
        const t = setInterval(tick, 1000);
        return () => clearInterval(t);
    }, [end, router]);
    const parts = [['h', 3600, 24], ['min', 60, 60], ['s', 1, 60]] as const;
    return (
        <div className="rebours" role="timer" aria-label={left === null ? undefined : `Fin dans ${Math.floor(left / 3600)} heures et ${Math.floor(left / 60) % 60} minutes`}>
            {parts.map(([name, per, mod]) => <span key={name} aria-hidden="true"><b>{left === null ? '--' : String(Math.floor(left / per) % mod).padStart(2, '0')}</b>{name}</span>)}
        </div>
    );
}

export default function FlashSale({ products }: { products: Product[] }) {
    if (!products.length) return null;
    return (
        <section className="flash" aria-labelledby="titre-flash"><div className="cadre">
            <div className="bloc-tete">
                <h2 id="titre-flash">Vente flash</h2>
                <Countdown end={products[0].flashEnd!} />
                <Link href="/offres" className="lien">Toutes les promotions<ArrowRight aria-hidden="true" /></Link>
            </div>
            <Rail label="Produits en vente flash">{products.map(p => <ProductCard key={p.id} product={p} flash />)}</Rail>
        </div></section>
    );
}
