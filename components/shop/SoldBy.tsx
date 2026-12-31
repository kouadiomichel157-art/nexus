import { BadgeCheck } from 'lucide-react';
import { GhostMark } from '@/components/ui/Logo';

/** L’écusson du stock de la boutique. */
export const Certified = () => <span className="certifie"><BadgeCheck aria-hidden="true" />Stock certifié</span>;

/** Le fantôme pour la boutique, deux lettres pour un vendeur indépendant. */
export const SellerMark = ({ seller }: { seller?: string }) => (seller
    ? <span className="vendeur-marque" aria-hidden="true">{seller.split(/\s+/).map(w => w[0]).join('').slice(0, 2)}</span>
    : <GhostMark />);

/** Qui vend cette ligne du panier. */
export default function SoldBy({ seller }: { seller?: string }) {
    return seller ? <span className="vendu">Vendu par {seller}</span> : <span className="vendu certifie"><BadgeCheck aria-hidden="true" />Stock certifié GhostMarket</span>;
}
