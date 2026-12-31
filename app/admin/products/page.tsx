"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/utils/supabase/client';
import type { ProductRow } from '@/components/admin/ProductPicker';

export default function AdminProductsPage() {
    const [products, setProducts] = useState<(ProductRow & { offers: { count: number }[] })[]>();
    const [error, setError] = useState(false);
    const [query, setQuery] = useState('');
    useEffect(() => {
        createClient().from('products').select('*, offers(count)').order('title').then(({ data, error }) => { setProducts((data as any) ?? []); setError(!!error); });
    }, []);
    const q = query.trim().toLowerCase();
    const list = products?.filter(p => p.title.toLowerCase().includes(q) || p.slug.includes(q)) ?? [];
    return (
        <>
            <h1>Catalogue <span>{products ? `${products.length} produit${products.length > 1 ? 's' : ''} dans la base.` : 'Chargement.'}</span></h1>
            <div className="flex flex-wrap items-end justify-between gap-x-6">
                <label className="champ chercher">Chercher<input type="search" placeholder="Titre ou adresse" value={query} onChange={e => setQuery(e.target.value)} /></label>
                <Link href="/admin/products/new" className="btn mb-[18px]">Ajouter un produit</Link>
            </div>
            {error && <p className="avis erreur" role="alert">Le catalogue n&apos;a pas pu être lu. Vérifiez la connexion à Supabase.</p>}
            <ul className="rangs">
                {list.map(p => {
                    const offers = p.offers?.[0]?.count ?? 0;
                    return (
                        <li key={p.id}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <span className="vignette">{p.image_url && <img src={p.image_url} alt="" loading="lazy" />}</span>
                            <div><b>{p.title}</b><span className="gris">{p.platform}, {offers ? `${offers} offre${offers > 1 ? 's' : ''}` : 'pas encore en vente'}{p.is_weekly_offer && ', offre de la semaine'}</span></div>
                            <div className="rangs-actions"><Link href={`/admin/offers/new?productId=${p.id}`} className="btn btn-noir">Ajouter une offre</Link><Link href={`/product/${p.slug}`} className="btn btn-calme">Voir la fiche</Link></div>
                        </li>
                    );
                })}
            </ul>
            {products && !error && !list.length && <p className="gris">{products.length ? 'Aucun produit à ce nom.' : 'Aucun produit dans la base. La boutique affiche ceux de lib/catalogue.ts.'}</p>}
        </>
    );
}
