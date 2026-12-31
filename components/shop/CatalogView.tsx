"use client";
import { useEffect, useMemo, useState } from 'react';
import { Heart as HeartIcon } from 'lucide-react';
import { useFavorites } from '@/context/FavoritesContext';
import { money, stars, type Platform, type Product } from '@/lib/catalogue';
import BrandLogo from '@/components/ui/BrandLogo';
import ProductCard from './ProductCard';

const SORTS = [
    { id: 'ventes', name: 'Les plus vendus', by: (a: Product, b: Product) => (b.sold ?? 0) - (a.sold ?? 0) },
    { id: 'notes', name: 'Les mieux notés', by: (a: Product, b: Product) => stars(b) - stars(a) },
    { id: 'bas', name: 'Prix croissant', by: (a: Product, b: Product) => a.price - b.price },
    { id: 'haut', name: 'Prix décroissant', by: (a: Product, b: Product) => b.price - a.price },
] as const;
const BUDGETS = [10000, 20000, 30000, 40000];
const FAVORITES = 'favoris';

/** Filtres toujours visibles : colonne à gauche sur ordinateur, lignes au téléphone. Ils sont gardés dans l'adresse. */
export default function CatalogView({ products }: { products: Product[] }) {
    const { favorites } = useFavorites();
    const [filter, setFilter] = useState('');
    const [budget, setBudget] = useState(0);
    const [genre, setGenre] = useState('');
    const [sort, setSort] = useState<(typeof SORTS)[number]>(SORTS[0]);
    const platforms = useMemo(() => [...new Set(products.map(p => p.platform))], [products]);
    const genres = useMemo(() => [...new Set(products.flatMap(p => p.genres ?? []))].sort((a, b) => a.localeCompare(b, 'fr')), [products]);

    /** L'adresse décide au départ, et quand on revient par un lien du menu. */
    useEffect(() => {
        const read = () => {
            const q = new URLSearchParams(location.search), wanted = q.get('plateforme') ?? '';
            setFilter(wanted === FAVORITES || platforms.some(p => p === wanted) ? wanted : '');
            setBudget(BUDGETS.includes(Number(q.get('budget'))) ? Number(q.get('budget')) : 0);
            setGenre(genres.includes(q.get('genre') ?? '') ? q.get('genre')! : '');
        };
        read();
        let seen = location.search;
        const t = setInterval(() => { if (location.search !== seen) { seen = location.search; read(); } }, 200);
        return () => clearInterval(t);
    }, [platforms, genres]);
    const write = (key: string, value: string) => {
        const url = new URL(location.href);
        if (value) url.searchParams.set(key, value); else url.searchParams.delete(key);
        history.replaceState(history.state, '', url);
    };
    const choose = (value: string) => { write('plateforme', value); setFilter(value); };
    const chooseBudget = (value: number) => { write('budget', value ? String(value) : ''); setBudget(value); };
    const chooseGenre = (value: string) => { write('genre', value); setGenre(value); };
    const clear = () => { ['plateforme', 'budget', 'genre'].forEach(k => write(k, '')); setFilter(''); setBudget(0); setGenre(''); };

    const list = products.filter(p => (!filter || (filter === FAVORITES ? favorites.includes(p.id) : p.platform === filter)) && (!budget || p.price <= budget) && (!genre || p.genres?.includes(genre))).sort(sort.by);
    const count = (p: Platform) => products.filter(x => x.platform === p).length;
    return (
        <div className="catalogue">
            <aside className="filtres" aria-label="Filtres">
                <div role="group" aria-labelledby="f-pf"><h2 id="f-pf">Plateforme</h2>
                    <div>
                        <button type="button" aria-pressed={!filter} onClick={() => choose('')}>Toutes<small>{products.length}</small></button>
                        {platforms.map(p => <button key={p} type="button" aria-pressed={filter === p} onClick={() => choose(filter === p ? '' : p)}><span className="puce-logo"><BrandLogo name={p} /></span>{p}<small>{count(p)}</small></button>)}
                        <button type="button" aria-pressed={filter === FAVORITES} onClick={() => choose(filter === FAVORITES ? '' : FAVORITES)}><span className="puce-logo"><HeartIcon aria-hidden="true" /></span>Favoris<small>{products.filter(p => favorites.includes(p.id)).length}</small></button>
                    </div>
                </div>
                <div role="group" aria-labelledby="f-bu"><h2 id="f-bu">Budget en FCFA</h2>
                    <div className="deux">{BUDGETS.map(b => <button key={b} type="button" aria-pressed={budget === b} onClick={() => chooseBudget(budget === b ? 0 : b)}><span className="cache">Jusqu&apos;à </span>≤ {money(b)}</button>)}</div>
                </div>
                {genres.length > 1 && (
                    <div role="group" aria-labelledby="f-ge"><h2 id="f-ge">Genre</h2>
                        <div className="puces">{genres.map(g => <button key={g} type="button" aria-pressed={genre === g} onClick={() => chooseGenre(genre === g ? '' : g)}>{g}</button>)}</div>
                    </div>
                )}
            </aside>
            <div>
                <div className="tri">
                    <p aria-live="polite"><b>{list.length}</b> produit{list.length > 1 ? 's' : ''}{(filter || budget || genre) && <button type="button" className="lien" onClick={clear}>Tout effacer</button>}</p>
                    <div className="pastilles" role="group" aria-label="Trier">{SORTS.map(s => <button key={s.id} type="button" aria-pressed={s === sort} onClick={() => setSort(s)}>{s.name}</button>)}</div>
                </div>
                {list.length
                    ? <ul className="grille">{list.map((p, i) => <ProductCard key={p.id} product={p} priority={i < 4} />)}</ul>
                    : <div className="vide"><h2>{filter === FAVORITES && !budget && !genre ? 'Aucun favori ici' : 'Rien avec ces filtres'} <span>{filter === FAVORITES && !budget && !genre ? "Touchez le cœur d'un produit : il reste enregistré sur cet appareil, sans compte." : 'Élargissez le budget ou changez de plateforme.'}</span></h2><button type="button" className="btn" onClick={clear}>Voir tous les produits</button></div>}
            </div>
        </div>
    );
}
