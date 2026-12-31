"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/utils/supabase/client';
import { money } from '@/lib/catalogue';
import type { ProductRow } from '@/components/admin/ProductPicker';

interface OfferRow { id: string; product_id: string; price: number; region: string; profiles: { username: string | null } | null; keys: { count: number }[] }

export default function StockPage() {
    const [products, setProducts] = useState<ProductRow[]>();
    const [offers, setOffers] = useState<OfferRow[]>([]);
    const [error, setError] = useState(false);
    const [query, setQuery] = useState('');
    useEffect(() => {
        const supabase = createClient();
        Promise.all([
            supabase.from('products').select('*').order('title'),
            // Seulement les clés encore à vendre.
            supabase.from('offers').select('*, profiles(username), keys(count)').eq('keys.is_sold', false),
        ]).then(([p, o]) => { setProducts(p.data ?? []); setOffers((o.data as any) ?? []); setError(!!(p.error || o.error)); });
    }, []);
    const left = (o: OfferRow) => o.keys?.[0]?.count ?? 0;
    const list = products?.filter(p => p.title.toLowerCase().includes(query.trim().toLowerCase())) ?? [];
    const total = offers.reduce((s, o) => s + left(o), 0);
    return (
        <>
            <h1>Stock <span>{products ? `${money(total)} clé${total > 1 ? 's' : ''} à vendre.` : 'Chargement.'}</span></h1>
            <div className="flex flex-wrap items-end justify-between gap-x-6">
                <label className="champ chercher">Chercher<input type="search" placeholder="Titre du produit" value={query} onChange={e => setQuery(e.target.value)} /></label>
                <Link href="/admin/stock/add" className="btn mb-[18px]">Ajouter des clés</Link>
            </div>
            {error && <p className="avis erreur" role="alert">Le stock n&apos;a pas pu être lu en entier. Vérifiez la connexion à Supabase.</p>}
            <ul className="rangs">
                {list.map(p => {
                    const own = offers.filter(o => o.product_id === p.id), sum = own.reduce((s, o) => s + left(o), 0);
                    return (
                        <li key={p.id}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <span className="vignette">{p.image_url && <img src={p.image_url} alt="" loading="lazy" />}</span>
                            <div><b>{p.title}</b><span className="gris">{p.platform}</span></div>
                            <span className={`etat${sum ? '' : ' erreur'}`} data-ton={sum ? undefined : 'creux'}>{sum ? `${money(sum)} clé${sum > 1 ? 's' : ''}` : 'Rupture'}</span>
                            <div className="sous-rangs">{own.length ? own.map(o => <span key={o.id}><span>{o.profiles?.username ?? 'Vendeur'}, {o.region}</span><span className="prix">{money(o.price)} FCFA, {left(o)} clé{left(o) > 1 ? 's' : ''}</span></span>) : <span className="gris">Aucune offre pour ce produit.</span>}</div>
                        </li>
                    );
                })}
            </ul>
            {products && !error && !list.length && <p className="gris">Aucun produit à afficher.</p>}
        </>
    );
}
