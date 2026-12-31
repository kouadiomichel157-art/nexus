"use client";
import { useCurrency } from '@/context/CurrencyContext';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Product } from '@/lib/catalogue';
import { findById } from '@/lib/options';
import { readOrder, type PlacedOrder } from '@/lib/payment';
import KeyTicket from './KeyTicket';

/** Clé d’exemple, toujours la même pour un même article. Les vraies clés viendront de la table `keys`. */
const sampleKey = (seed: string) => {
    const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let n = [...seed].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
    return Array.from({ length: 12 }, (_, i) => { n = (n * 1103515245 + 12345) >>> 0; return (i && i % 4 === 0 ? '-' : '') + letters[(n >>> 16) % letters.length]; }).join('');
};

export default function OrderDelivered() {
    const { full } = useCurrency();
    const [order, setOrder] = useState<PlacedOrder | null>();
    useEffect(() => setOrder(readOrder()), []);
    if (order === undefined) return <section><div className="cadre"><h1>Votre commande <span>Un instant.</span></h1></div></section>;
    if (!order) return (
        <section><div className="cadre">
            <h1>Aucune commande ici <span>Elle est peut-être dans votre compte.</span></h1>
            <div className="flex flex-wrap gap-2"><Link href="/orders" className="btn">Mes commandes</Link><Link href="/catalogue" className="btn btn-calme">Voir le catalogue</Link></div>
        </div></section>
    );
    const tickets = order.items.flatMap(item => Array.from({ length: item.quantity }, (_, n) => ({
        product: findById(item.id) ?? ({ ...item, face: item.platform } as unknown as Product),
        code: sampleKey(`${order.id}${item.id}${n}`), key: `${item.id}-${n}`, seller: item.seller,
    })));
    return (
        <section><div className="cadre">
            <h1>C’est payé <span>{tickets.length > 1 ? `Vos ${tickets.length} clés sont prêtes.` : 'Votre clé est prête.'}</span></h1>
            <div className="livraison">
                <div className="tickets">
                    {tickets.map(t => <KeyTicket key={t.key} product={t.product} code={t.code} lines={[['Commande', order.id], ['Activation', t.product.platform], ['Vendu par', t.seller ?? 'GhostMarket, stock certifié']]} note="Une clé vue n’est plus remboursable. Ceci est une clé d’exemple." />)}
                </div>
            </div>
            <div className="achat bloc">
                <div>
                    <h2>{full(order.total)} <span>{order.method}.</span></h2>
                    <p className="mt-4 max-w-[52ch] gris">En service réel, un reçu partirait à {order.email}. Dans cette démonstration, aucun e-mail n’est envoyé et rien n’est débité.</p>
                </div>
                <div className="flex flex-wrap gap-2"><Link href="/support" className="btn">Activer ma clé</Link><Link href="/catalogue" className="btn btn-calme">Continuer mes achats</Link></div>
            </div>
        </div></section>
    );
}
