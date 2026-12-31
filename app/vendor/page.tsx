"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/utils/supabase/client';
import { money } from '@/lib/catalogue';

interface OfferRow { id: string; price: number; region: string; stock: number; products: { title: string; slug: string; image_url: string } | null; keys: { count: number }[] }

export default function VendorDashboardPage() {
    const [offers, setOffers] = useState<OfferRow[]>();
    const [error, setError] = useState(false);
    useEffect(() => {
        (async () => {
            const supabase = createClient();
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) { setOffers([]); return setError(true); }
            // Les clés comptées ici sont celles déjà vendues.
            const { data, error } = await supabase.from('offers').select('*, products(title, slug, image_url), keys(count)').eq('vendor_id', user.id).eq('keys.is_sold', true);
            setOffers((data as any) ?? []);
            setError(!!error);
        })();
    }, []);
    const sold = (o: OfferRow) => o.keys?.[0]?.count ?? 0;
    const sales = offers?.reduce((s, o) => s + sold(o), 0) ?? 0, revenue = offers?.reduce((s, o) => s + sold(o) * o.price, 0) ?? 0;
    return (
        <>
            <h1>Vos ventes <span>{offers ? `${offers.length} offre${offers.length > 1 ? 's' : ''} en ligne.` : 'Chargement.'}</span></h1>
            {error && <p className="avis erreur mb-8" role="alert">Vos offres n&apos;ont pas pu être lues. Rechargez la page dans un instant.</p>}
            <dl className="mesures">
                <div><dt>Ventes, au prix actuel</dt><dd>{offers ? money(revenue) : '…'} <small>FCFA</small></dd></div>
                <div><dt>Clés vendues</dt><dd>{offers ? money(sales) : '…'}</dd></div>
                <div><dt>Offres en ligne</dt><dd>{offers ? offers.length : '…'}</dd></div>
            </dl>
            <div className="bloc">
                <div className="bloc-tete"><h2>Vos offres</h2><Link href="/vendor/offers/new" className="btn">Nouvelle offre</Link></div>
                {offers?.length
                    ? <ul className="rangs">{offers.map(o => (
                        <li key={o.id}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <span className="vignette">{o.products?.image_url && <img src={o.products.image_url} alt="" loading="lazy" />}</span>
                            <div><b>{o.products?.title ?? 'Produit retiré'}</b><span className="gris">{o.region}, {sold(o)} vendue{sold(o) > 1 ? 's' : ''}</span></div>
                            <b className="prix">{money(o.price)} FCFA</b>
                        </li>
                    ))}</ul>
                    : <p className="gris">{offers ? 'Aucune offre pour le moment.' : 'Chargement de vos offres.'}</p>}
            </div>
        </>
    );
}
