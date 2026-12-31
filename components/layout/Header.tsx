"use client";
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Heart, Search, ShoppingCart, UserRound } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useFavorites } from '@/context/FavoritesContext';
import { DEMO } from '@/lib/demo';
import type { Product, Section } from '@/lib/catalogue';
import { RAYONS } from '@/lib/recherche';
import Menu from '@/components/ui/Menu';
import { Wordmark } from '@/components/ui/Logo';
import CurrencyPicker from './CurrencyPicker';
import SearchDialog from './SearchDialog';

const SCOPES: { id: Section | ''; name: string }[] = [{ id: '', name: 'Tout' }, ...RAYONS.map(r => ({ id: r.id, name: r.name }))];
const SHELVES = [
    { href: '/catalogue', label: 'Catalogue' },
    { href: '/offres', label: 'Promotions' },
    { href: '/jeux', label: 'Jeux' },
    { href: '/fortnite', label: 'Fortnite' },
    { href: '/cartes', label: 'Cartes cadeaux' },
    { href: '/abonnements', label: 'Abonnements' },
    { href: '/logiciels', label: 'Logiciels' },
    { href: '/support', label: 'Aide' },
];

export default function Header({ products }: { products: Product[] }) {
    const pathname = usePathname();
    const { totalItems } = useCart();
    const { favorites } = useFavorites();
    const [searching, setSearching] = useState(false);
    const [scope, setScope] = useState<Section | ''>('');
    const search = (rayon: Section | '' = '') => { setScope(rayon); setSearching(true); };
    const close = useCallback(() => setSearching(false), []);

    useEffect(() => setSearching(false), [pathname]);
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setScope(''); setSearching(true); } };
        addEventListener('keydown', onKey);
        return () => removeEventListener('keydown', onKey);
    }, []);
    const badge = totalItems > 0 && <b key={totalItems}>{totalItems}</b>;
    const cartLabel = `Panier, ${totalItems} article${totalItems > 1 ? 's' : ''}`;
    return (
        <>
            <div className="bandeau"><div className="cadre">{DEMO && <p><span className="seul-ordi">Boutique en démonstration : vendeurs, ventes, avis et stock d’exemple. Aucun paiement réel.</span><span className="seul-tel">Démo, aucun paiement réel</span></p>}<CurrencyPicker /></div></div>
            <header className="entete">
                <div className="cadre entete-haut">
                    <Link href="/" className="marque" aria-label="GhostMarket, accueil"><Wordmark /></Link>
                    <div className="barre-recherche" role="search">
                        <Menu className="barre-rayon" label="Chercher dans un rayon" value={scope} options={SCOPES} onChange={search} />
                        <button type="button" className="champ-recherche" aria-label="Chercher un produit" onClick={() => search(scope)}>
                            <span aria-hidden="true">Un jeu, une carte, un budget…</span><kbd aria-hidden="true">Ctrl K</kbd><i aria-hidden="true"><Search /></i>
                        </button>
                    </div>
                    <div className="entete-droite">
                        <Link href="/catalogue?plateforme=favoris" className="entete-outil" aria-label={`Favoris, ${favorites.length}`}><Heart aria-hidden="true" /><span>Favoris</span>{favorites.length > 0 && <b key={favorites.length}>{favorites.length}</b>}</Link>
                        <Link href="/orders" className="entete-outil" aria-label="Mon compte"><UserRound aria-hidden="true" /><span>Compte</span></Link>
                        <Link href="/cart" className="entete-outil" aria-label={cartLabel} data-panier><ShoppingCart aria-hidden="true" /><span>Panier</span>{badge}</Link>
                    </div>
                </div>
                <nav className="rayons" aria-label="Rayons">
                    <div className="cadre">
                        <ul>{SHELVES.map(({ href, label }) => <li key={href}><Link href={href} aria-current={pathname === href ? 'page' : undefined}>{label}</Link></li>)}</ul>
                    </div>
                </nav>
                <SearchDialog open={searching} scope={scope} onClose={close} products={products} />
            </header>
        </>
    );
}
