"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/utils/supabase/client';
import { money } from '@/lib/catalogue';
import type { Database } from '@/utils/supabase/types';

type Order = Database['public']['Tables']['orders']['Row'];
const STATUS = { completed: 'Payée', pending: 'En attente', failed: 'Échouée' };

export default function AdminDashboardPage() {
    const [stats, setStats] = useState<{ products: number; users: number; offers: number; orders: Order[] }>();
    const [failed, setFailed] = useState(false);
    useEffect(() => {
        const supabase = createClient();
        const count = (table: 'products' | 'profiles' | 'offers') => supabase.from(table).select('*', { count: 'exact', head: true });
        Promise.all([count('products'), count('profiles'), count('offers'), supabase.from('orders').select('*').order('created_at', { ascending: false }).limit(1000)])
            .then(([p, u, o, r]) => {
                setFailed([p, u, o, r].some(x => x.error));
                setStats({ products: p.count ?? 0, users: u.count ?? 0, offers: o.count ?? 0, orders: (r.data as Order[]) ?? [] });
            });
    }, []);
    const paid = stats?.orders.filter(o => o.status === 'completed') ?? [];
    const show = (n?: number) => (stats && n !== undefined ? money(n) : '…');
    return (
        <>
            <h1>Vue d&apos;ensemble <span>{stats ? `${money(paid.length)} commande${paid.length > 1 ? 's' : ''} payée${paid.length > 1 ? 's' : ''}.` : 'Chargement.'}</span></h1>
            {failed && <p className="avis erreur mb-8" role="alert">Une partie des données n&apos;a pas pu être lue. Vérifiez la connexion à Supabase.</p>}
            <dl className="mesures">
                <div><dt>Encaissé</dt><dd>{show(paid.reduce((s, o) => s + o.total, 0))} <small>FCFA</small></dd></div>
                <div><dt>Produits</dt><dd>{show(stats?.products)}</dd></div>
                <div><dt>Offres</dt><dd>{show(stats?.offers)}</dd></div>
                <div><dt>Comptes</dt><dd>{show(stats?.users)}</dd></div>
            </dl>
            <div className="bloc">
                <div className="bloc-tete"><h2>Dernières commandes</h2><Link href="/admin/products/new" className="btn">Ajouter un produit</Link></div>
                {stats?.orders.length
                    ? <table className="table"><thead><tr><th>Commande</th><th>Date</th><th>État</th><th>Total</th></tr></thead><tbody>
                        {stats.orders.slice(0, 8).map(o => <tr key={o.id}><td>{o.id.slice(0, 8)}</td><td>{new Date(o.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</td><td><span className="etat" data-ton={o.status === 'completed' ? undefined : 'creux'}>{STATUS[o.status]}</span></td><td className="prix">{money(o.total)} FCFA</td></tr>)}
                    </tbody></table>
                    : <p className="gris">{stats ? 'Aucune commande enregistrée pour le moment.' : 'Chargement des commandes.'}</p>}
            </div>
        </>
    );
}
