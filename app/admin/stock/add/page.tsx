"use client";
import { FormEvent, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';
import { money } from '@/lib/catalogue';
import ProductPicker, { type ProductRow } from '@/components/admin/ProductPicker';

interface OfferRow { id: string; price: number; region: string; profiles: { username: string | null } | null }

export default function AddStockPage() {
    const router = useRouter();
    const [products, setProducts] = useState<ProductRow[]>();
    const [productId, setProductId] = useState('');
    const [offers, setOffers] = useState<OfferRow[]>();
    const [offerId, setOfferId] = useState('');
    const [text, setText] = useState('');
    const [status, setStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
    const [error, setError] = useState('');

    useEffect(() => { createClient().from('products').select('*').order('title').then(({ data }) => setProducts(data ?? [])); }, []);
    useEffect(() => {
        setOffers(undefined);
        setOfferId('');
        if (!productId) return;
        let live = true;
        createClient().from('offers').select('*, profiles(username)').eq('product_id', productId).then(({ data }) => { if (live) setOffers((data as any) ?? []); });
        return () => { live = false; };
    }, [productId]);

    /** Une clé par ligne. Les lignes vides et les doublons sont retirés. */
    const lines = text.split('\n').map(l => l.trim()).filter(Boolean), keys = [...new Set(lines)], doubles = lines.length - keys.length;
    const submit = async (e: FormEvent) => {
        e.preventDefault();
        if (!offerId || !keys.length) return setError(offerId ? 'Collez au moins une clé.' : 'Choisissez un produit, puis une offre.');
        setStatus('saving');
        setError('');
        const { error } = await createClient().from('keys').insert(keys.map(code => ({ offer_id: offerId, code, is_sold: false })));
        if (error) { setError(`Aucune clé n'est enregistrée : ${error.message}`); return setStatus('idle'); }
        setStatus('saved');
        setTimeout(() => router.push('/admin/stock'), 1100);
    };
    return (
        <>
            <h1>Ajouter des clés <span>Une par ligne.</span></h1>
            <div className="fiche-gestion">
                <form onSubmit={submit}>
                    {products ? <ProductPicker products={products} value={productId} onChange={setProductId} /> : <p className="gris">Chargement des produits.</p>}
                    {productId && offers && (offers.length
                        ? <fieldset className="groupe border-0 p-0 m-0"><legend className="mb-2">Offre</legend><div className="choix">{offers.map(o => <label key={o.id}><input type="radio" name="offre" checked={o.id === offerId} onChange={() => setOfferId(o.id)} /><span>{o.profiles?.username ?? 'Vendeur'}, {o.region}</span><span className="prix">{money(o.price)} FCFA</span></label>)}</div></fieldset>
                        : <p className="avis">Ce produit n&apos;a pas encore d&apos;offre. <Link className="underline underline-offset-4" href={`/admin/offers/new?productId=${productId}`}>Créer une offre</Link></p>)}
                    <label className="champ">Clés<textarea className="cles" spellCheck={false} autoComplete="off" placeholder={'XXXX-XXXX-XXXX\nYYYY-YYYY-YYYY'} value={text} onChange={e => setText(e.target.value)} /></label>
                    {error && <p className="avis erreur" role="alert">{error}</p>}
                    <button type="submit" className="btn justify-self-start" disabled={status !== 'idle'}><span aria-live="polite">{{ idle: 'Ajouter au stock', saving: 'Enregistrement en cours', saved: 'Clés ajoutées' }[status]}</span></button>
                </form>
                <aside className="resume" aria-label="Décompte"><h2>À ajouter</h2><span className="montant">{money(keys.length)}<small>clé{keys.length > 1 ? 's' : ''}</small></span><p className="gris">{doubles ? `${doubles} doublon${doubles > 1 ? 's' : ''} retiré${doubles > 1 ? 's' : ''}.` : 'Les lignes vides et les doublons sont retirés.'}</p></aside>
            </div>
        </>
    );
}
