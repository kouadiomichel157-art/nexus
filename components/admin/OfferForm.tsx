"use client";
import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';
import { money } from '@/lib/catalogue';
import ProductPicker, { type ProductRow } from './ProductPicker';

/** Mettre un produit en vente. `official` : le choix « vendu par GhostMarket », réservé à l’administration. */
export default function OfferForm({ back, official = false }: { back: string; official?: boolean }) {
    const router = useRouter();
    const [products, setProducts] = useState<ProductRow[]>([]);
    const [productId, setProductId] = useState('');
    const [form, setForm] = useState({ price: '', stock: '99', region: 'Monde', nexus: official });
    const [state, setState] = useState<{ status: 'loading' | 'idle' | 'saving' | 'saved'; error?: string }>({ status: 'loading' });

    useEffect(() => {
        setProductId(new URLSearchParams(location.search).get('productId') ?? '');
        createClient().from('products').select('*').order('title').then(({ data, error }) => {
            setProducts(data ?? []);
            setState({ status: 'idle', error: error ? 'La base ne répond pas. Rechargez la page dans un instant.' : undefined });
        });
    }, []);

    const price = parseInt(form.price, 10), stock = parseInt(form.stock, 10);
    const submit = async (e: FormEvent) => {
        e.preventDefault();
        if (!productId) return setState({ status: 'idle', error: 'Choisissez un produit dans la liste.' });
        setState({ status: 'saving' });
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return setState({ status: 'idle', error: 'Votre session a expiré. Reconnectez-vous.' });
        const { error } = await supabase.from('offers').insert([{ product_id: productId, vendor_id: user.id, price, stock, region: form.region.trim() || 'Monde', is_nexus_official: form.nexus }]);
        if (error) return setState({ status: 'idle', error: `L’offre n’est pas enregistrée : ${error.message}` });
        setState({ status: 'saved' });
        setTimeout(() => { router.push(back); router.refresh(); }, 900);
    };
    const chosen = products.find(p => p.id === productId);
    return (
        <div className="fiche-gestion">
            <form onSubmit={submit}>
                {state.status === 'loading' ? <p className="gris">Chargement des produits.</p> : <ProductPicker products={products} value={productId} onChange={setProductId} />}
                <div className="champ-double">
                    <label className="champ">Prix en francs CFA<input type="number" inputMode="numeric" min={1} step={1} required placeholder="15000" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} /></label>
                    <label className="champ">Stock<input type="number" inputMode="numeric" min={0} step={1} required value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} /></label>
                </div>
                <label className="champ">Région où la clé s’active<input value={form.region} onChange={e => setForm({ ...form, region: e.target.value })} /></label>
                {official && <label className="bascule"><input type="checkbox" checked={form.nexus} onChange={e => setForm({ ...form, nexus: e.target.checked })} /><i aria-hidden="true" />Stock certifié GhostMarket</label>}
                {state.error && <p className="avis erreur" role="alert">{state.error}</p>}
                <button type="submit" className="btn justify-self-start" disabled={state.status !== 'idle'}><span aria-live="polite">{{ loading: 'Mettre en vente', idle: 'Mettre en vente', saving: 'Enregistrement en cours', saved: 'Offre en vente' }[state.status]}</span></button>
            </form>
            <aside className="resume" aria-label="Aperçu de l’offre">
                <h2>{chosen?.title ?? 'Votre offre'}</h2>
                <span className="montant">{price > 0 ? money(price) : '0'}<small>FCFA</small></span>
                <p className="gris">Le client paie en plus les frais de son moyen de paiement. La fiche montre d’abord le stock certifié GhostMarket, puis les vendeurs du moins cher au plus cher.</p>
            </aside>
        </div>
    );
}
