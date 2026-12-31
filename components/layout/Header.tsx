"use client";
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Heart, Home, LayoutGrid, Search, ShoppingCart, UserRound } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useFavorites } from '@/context/FavoritesContext';
import { DEMO } from '@/lib/demo';
import type { Product } from '@/lib/catalogue';
import { Wordmark } from '@/components/ui/Logo';
import SearchDialog from './SearchDialog';

const SHELVES = [
    { href: '/offres', label: 'Promotions' },
    { href: '/jeux', label: 'Jeux' },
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
    const close = useCallback(() => setSearching(false), []);
    const isAccount = /^\/(orders|keys|profile|login|register)/.test(pathname);

    useEffect(() => setSearching(false), [pathname]);
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearching(true); } };
        addEventListener('keydown', onKey);
        return () => removeEventListener('keydown', onKey);
    }, []);
    const badge = totalItems > 0 && <b key={totalItems}>{totalItems}</b>;
    const cartLabel = `Panier, ${totalItems} article${totalItems > 1 ? 's' : ''}`;
    return (
        <>
            {DEMO && <p className="bandeau">Boutique en démonstration : ventes, avis et stock d&apos;exemple. Aucun paiement réel.</p>}
            <header className="entete">
                <div className="cadre entete-haut">
                    <Link href="/" className="marque" aria-label="GhostMarket, accueil"><Wordmark /></Link>
                    <button type="button" className="champ-recherche" aria-label="Chercher un produit" onClick={() => setSearching(true)}>
                        <Search aria-hidden="true" /><span aria-hidden="true">Jeu, carte cadeau, abonnement</span><kbd aria-hidden="true">Ctrl K</kbd>
                    </button>
                    <div className="entete-droite">
                        <Link href="/catalogue?plateforme=favoris" className="entete-outil" aria-label={`Favoris, ${favorites.length}`}><Heart aria-hidden="true" /><span>Favoris</span>{favorites.length > 0 && <b key={favorites.length}>{favorites.length}</b>}</Link>
                        <Link href="/orders" className="entete-outil seul-ordi" aria-label="Mon compte"><UserRound aria-hidden="true" /><span>Compte</span></Link>
                        <Link href="/cart" className="entete-outil" aria-label={cartLabel} data-panier><ShoppingCart aria-hidden="true" /><span>Panier</span>{badge}</Link>
                    </div>
                </div>
                <nav className="rayons" aria-label="Rayons">
                    <div className="cadre">
                        <ul>{SHELVES.map(({ href, label }) => <li key={href}><Link href={href} aria-current={pathname === href ? 'page' : undefined}>{label}</Link></li>)}</ul>
                    </div>
                </nav>
                <SearchDialog open={searching} onClose={close} products={products} />
            </header>
            <nav className="tabbar" aria-label="Raccourcis" data-cache={pathname.startsWith('/product/')}>
                <Link href="/" aria-current={pathname === '/' ? 'page' : undefined}><Home aria-hidden="true" />Accueil</Link>
                <Link href="/catalogue" aria-current={pathname === '/catalogue' ? 'page' : undefined}><LayoutGrid aria-hidden="true" />Rayons</Link>
                <button type="button" onClick={() => setSearching(true)}><Search aria-hidden="true" />Chercher</button>
                <Link href="/cart" aria-current={pathname === '/cart' ? 'page' : undefined} aria-label={cartLabel} data-panier><ShoppingCart aria-hidden="true" />Panier{badge}</Link>
                <Link href="/orders" aria-current={isAccount ? 'page' : undefined}><UserRound aria-hidden="true" />Compte</Link>
            </nav>
        </>
    );
}
