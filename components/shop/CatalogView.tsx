"use client";
import { useCurrency } from '@/context/CurrencyContext';
import { ALL_BUDGETS } from '@/lib/devises';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Heart as HeartIcon, SlidersHorizontal, Tag, X } from 'lucide-react';
import { useFavorites } from '@/context/FavoritesContext';
import { stars, type Product } from '@/lib/catalogue';
import { NO_FILTERS, RAYONS, buildIndex, search, toQuery, type Filters } from '@/lib/recherche';
import BrandLogo from '@/components/ui/BrandLogo';
import Menu from '@/components/ui/Menu';
import ProductCard from './ProductCard';

const SORTS = [
    { id: 'pertinence', name: 'Pertinence', by: null },
    { id: 'ventes', name: 'Les plus vendus', by: (a: Product, b: Product) => (b.sold ?? 0) - (a.sold ?? 0) },
    { id: 'notes', name: 'Les mieux notés', by: (a: Product, b: Product) => stars(b) - stars(a) },
    { id: 'bas', name: 'Prix croissant', by: (a: Product, b: Product) => a.price - b.price },
    { id: 'haut', name: 'Prix décroissant', by: (a: Product, b: Product) => b.price - a.price },
] as const;
type Sort = (typeof SORTS)[number]['id'];
const FAVORITES = 'favoris';

/** Le catalogue et ses filtres, gardés dans l’adresse. Colonne à gauche sur ordinateur, panneau du bas au téléphone. */
export default function CatalogView({ products }: { products: Product[] }) {
    const { show, full, unit, budgets } = useCurrency();
    const { favorites } = useFavorites();
    const [f, setF] = useState<Filters>(NO_FILTERS);
    const [sort, setSort] = useState<Sort>('ventes');
    /** La dernière adresse lue ou écrite ici. */
    const seen = useRef('');
    const sheet = useRef<HTMLDialogElement>(null);
    const index = useMemo(() => buildIndex(products), [products]);
    const platforms = useMemo(() => [...new Set(products.map(p => p.platform))], [products]);
    const genres = useMemo(() => [...new Set(products.flatMap(p => p.genres ?? []))].sort((a, b) => a.localeCompare(b, 'fr')), [products]);
    const shelves = useMemo(() => RAYONS.filter(r => products.some(p => p.section === r.id)), [products]);

    /** L’adresse décide au départ, et quand on revient par un lien du menu ou de la recherche. */
    useEffect(() => {
        const read = () => {
            const u = new URLSearchParams(location.search), get = (k: string) => u.get(k) ?? '';
            const plateforme = get('plateforme'), budget = Number(get('budget')), q = get('q').slice(0, 80);
            setF({
                q, budget: ALL_BUDGETS.includes(budget) ? budget : 0, promo: get('promo') === '1',
                rayon: shelves.find(s => s.id === get('rayon'))?.id ?? '',
                plateforme: plateforme === FAVORITES || platforms.some(p => p === plateforme) ? plateforme : '',
                genre: genres.includes(get('genre')) ? get('genre') : '',
            });
            setSort(q ? 'pertinence' : 'ventes');
        };
        read();
        seen.current = location.search;
        const t = setInterval(() => { if (location.search !== seen.current) { seen.current = location.search; read(); } }, 200);
        return () => clearInterval(t);
    }, [platforms, genres, shelves]);
    /** Le changement passe par l’adresse sans la relire : le tri choisi reste. */
    const set = (change: Partial<Filters>) => {
        const next = { ...f, ...change };
        seen.current = toQuery(next);
        history.replaceState(history.state, '', location.pathname + seen.current);
        setF(next);
    };
    const clear = () => { set(NO_FILTERS); if (sort === 'pertinence') setSort('ventes'); };

    const onlyHearts = f.plateforme === FAVORITES;
    const find = (x: Filters) => { const { list } = search(index, x.plateforme === FAVORITES ? { ...x, plateforme: '' } : x); return x.plateforme === FAVORITES ? list.filter(p => favorites.includes(p.id)) : list; };
    const by = SORTS.find(s => s.id === sort)!.by, found = find(f), list = by ? [...found].sort(by) : found;
    const count = (change: Partial<Filters>) => find({ ...f, ...change }).length;
    const sorts = SORTS.filter(s => s.by || f.q);
    const active: [string, Partial<Filters>][] = [
        ...(f.q ? [[`« ${f.q} »`, { q: '' }] as [string, Partial<Filters>]] : []),
        ...(f.rayon ? [[RAYONS.find(r => r.id === f.rayon)!.name, { rayon: '' }] as [string, Partial<Filters>]] : []),
        ...(f.plateforme ? [[onlyHearts ? 'Favoris' : f.plateforme, { plateforme: '' }] as [string, Partial<Filters>]] : []),
        ...(f.budget ? [[`≤ ${full(f.budget)}`, { budget: 0 }] as [string, Partial<Filters>]] : []),
        ...(f.genre ? [[f.genre, { genre: '' }] as [string, Partial<Filters>]] : []),
        ...(f.promo ? [['En promotion', { promo: false }] as [string, Partial<Filters>]] : []),
    ];

    /** Les mêmes filtres servent à la colonne et au panneau : `k` garde des identifiants distincts. */
    const panel = (k: string) => (
        <>
            {shelves.length > 1 && (
                <div role="group" aria-labelledby={`${k}-ra`}><h2 id={`${k}-ra`}>Rayon</h2>
                    <div>{shelves.map(r => <button key={r.id} type="button" aria-pressed={f.rayon === r.id} disabled={f.rayon !== r.id && !count({ rayon: r.id })} onClick={() => set({ rayon: f.rayon === r.id ? '' : r.id })}>{r.name}<small>{count({ rayon: r.id })}</small></button>)}</div>
                </div>
            )}
            <div role="group" aria-labelledby={`${k}-pf`}><h2 id={`${k}-pf`}>Plateforme</h2>
                <div>
                    {platforms.map(p => <button key={p} type="button" aria-pressed={f.plateforme === p} disabled={f.plateforme !== p && !count({ plateforme: p })} onClick={() => set({ plateforme: f.plateforme === p ? '' : p })}><span className="puce-logo"><BrandLogo name={p} /></span>{p}<small>{count({ plateforme: p })}</small></button>)}
                    <button type="button" aria-pressed={onlyHearts} onClick={() => set({ plateforme: onlyHearts ? '' : FAVORITES })}><span className="puce-logo"><HeartIcon aria-hidden="true" /></span>Favoris<small>{count({ plateforme: FAVORITES })}</small></button>
                </div>
            </div>
            <div role="group" aria-labelledby={`${k}-bu`}><h2 id={`${k}-bu`}>Prix en {unit}</h2>
                <div className="deux">{budgets.map(b => <button key={b} type="button" aria-pressed={f.budget === b} disabled={f.budget !== b && !count({ budget: b })} onClick={() => set({ budget: f.budget === b ? 0 : b })}><span className="cache">Jusqu’à </span>≤ {show(b)}</button>)}</div>
                <button type="button" className="filtre-promo" aria-pressed={f.promo} disabled={!f.promo && !count({ promo: true })} onClick={() => set({ promo: !f.promo })}><Tag aria-hidden="true" />En promotion<small>{count({ promo: true })}</small></button>
            </div>
            {genres.length > 1 && (
                <div role="group" aria-labelledby={`${k}-ge`}><h2 id={`${k}-ge`}>Genre</h2>
                    <div className="puces">{genres.map(g => <button key={g} type="button" aria-pressed={f.genre === g} disabled={f.genre !== g && !count({ genre: g })} onClick={() => set({ genre: f.genre === g ? '' : g })}>{g}</button>)}</div>
                </div>
            )}
        </>
    );
    return (
        <div className="catalogue">
            <aside className="filtres" aria-label="Filtres">{panel('f')}</aside>
            <div>
                <div className="tri">
                    <p aria-live="polite"><b>{list.length}</b> produit{list.length > 1 ? 's' : ''}</p>
                    <div className="pastilles" role="group" aria-label="Trier">{sorts.map(s => <button key={s.id} type="button" aria-pressed={s.id === sort} onClick={() => setSort(s.id)}>{s.name}</button>)}</div>
                    <div className="outils">
                        <button type="button" onClick={() => sheet.current?.showModal()}><SlidersHorizontal aria-hidden="true" />Filtrer{active.length > 0 && <b>{active.length}</b>}</button>
                        <Menu className="ordre" label="Trier" value={sort} options={sorts} onChange={setSort} align="fin" />
                    </div>
                </div>
                {active.length > 0 && (
                    <div className="actifs" role="group" aria-label="Filtres choisis">
                        {active.map(([name, change]) => <button key={name} type="button" aria-label={`Enlever ${name}`} onClick={() => set(change)}>{name}<X aria-hidden="true" /></button>)}
                        <button type="button" className="lien" onClick={clear}>Tout effacer</button>
                    </div>
                )}
                {list.length
                    ? <ul className="grille">{list.map((p, i) => <ProductCard key={p.id} product={p} priority={i < 4} />)}</ul>
                    : <div className="vide"><h2>{onlyHearts && active.length < 2 ? 'Aucun favori ici' : 'Rien avec ces filtres'} <span>{onlyHearts && active.length < 2 ? 'Touchez le cœur d’un produit : il reste enregistré sur cet appareil, sans compte.' : 'Élargissez le budget ou changez de plateforme.'}</span></h2><button type="button" className="btn" onClick={clear}>Voir tous les produits</button></div>}
            </div>
            <dialog ref={sheet} className="panneau" aria-label="Filtrer les produits" onClick={e => { if (e.target === sheet.current) sheet.current?.close(); }}>
                <div className="panneau-tete"><h2>Filtrer</h2><button type="button" className="btn btn-calme btn-icone" aria-label="Fermer les filtres" onClick={() => sheet.current?.close()}><X aria-hidden="true" /></button></div>
                <div className="filtres">{panel('s')}</div>
                <div className="panneau-bas"><button type="button" className="btn btn-calme" disabled={!active.length} onClick={clear}>Effacer</button><button type="button" className="btn" onClick={() => sheet.current?.close()}>Voir {list.length} produit{list.length > 1 ? 's' : ''}</button></div>
            </dialog>
        </div>
    );
}
