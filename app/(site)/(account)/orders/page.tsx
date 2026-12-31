import type { Metadata } from 'next';
import Price from '@/components/ui/Price';

export const metadata: Metadata = { title: 'Mes commandes' };

/** Commandes d’exemple, reprises de la première version. À remplacer par la table `orders`. */
const ORDERS = [
    { id: 'GM-88321', date: '2 janvier 2026', total: 34900, status: 'Terminée' },
    { id: 'GM-88204', date: '28 décembre 2025', total: 12500, status: 'Terminée' },
    { id: 'GM-87992', date: '15 décembre 2025', total: 5000, status: 'Remboursée' },
];

export default function OrdersPage() {
    return (
        <>
            <table className="table">
                <thead><tr><th>Commande</th><th>Date</th><th>État</th><th>Total</th></tr></thead>
                <tbody>
                    {ORDERS.map(o => <tr key={o.id}><td>{o.id}</td><td>{o.date}</td><td><span className="etat" data-ton={o.status === 'Terminée' ? undefined : 'creux'}>{o.status}</span></td><td className="prix"><Price value={o.total} /></td></tr>)}
                </tbody>
            </table>
            <p className="mt-6 gris">Commandes d’exemple.</p>
        </>
    );
}
