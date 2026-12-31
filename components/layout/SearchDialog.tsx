"use client";
import { useCurrency } from '@/context/CurrencyContext';
import { KeyboardEvent, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Check, Clock, Search, ShoppingCart, Tag, X } from 'lucide-react';
import { discount, stars, type Product, type Section } from '@/lib/catalogue';
import { NO_FILTERS, RAYONS, buildIndex, clearSearches, plain, readSearches, saveSearch, search, toQuery, type Filters } from '@/lib/recherche';
import { optionsOf } from '@/lib/options';
import { useCart } from '@/context/CartContext';
import BrandLogo from '@/components/ui/BrandLogo';
import Stars from '@/components/ui/Stars';
import { Thumb } from '@/components/shop/Cover';

/** Des recherches toutes prêtes. Les plafonds suivent la devise. */
const ideas = (low: number, high: number, full: (n: number) => string): [string, Partial<Filters>][] => [['GTA', { q: 'gta' }], ['Carte PSN', { q: 'carte psn' }], ['Game Pass', { q: 'game pass' }], ['Jeux de rôle', { q: 'rpg' }], [`Steam à moins de ${full(high)}`, { plateforme: 'Steam', budget: high }], [`Moins de ${full(low)}`, { budget: low }]];
const SHOWN = 8;

/** Le titre, avec les lettres cherchées en jaune. */
function Marked({ text, words }: { text: string; words: string[] }) {
    return <>{text.split(/(\s+)/).map((part, i) => {
        const bare = plain(part), hit = words.filter(w => bare.startsWith(w)).sort((a, b) => b.length - a.length)[0];
        return hit && bare.length === part.length ? <span key={i}><mark>{part.slice(0, hit.length)}</mark>{part.slice(hit.length)}</span> : part;
    })}</>;
}

/** Le produit visé : son image, son vrai logo, ses options et son prix, sans quitter la recherche. */
function Preview({ product: p, onOpen }: { product: Product; onOpen: () => void }) {
    const { show, unit } = useCurrency();
    const { addToCart } = useCart();
    const [added, setAdded] = useState(false);
    useEffect(() => {
        if (!added) return;
        const t = setTimeout(() => setAdded(false), 1600);
        return () => clearTimeout(t);
    }, [added]);
    const options = optionsOf(p), off = discount(p), href = `/product/${p.slug}`;
    return (
        <aside className="apercu-vif" aria-label={`Aperçu : ${p.title}`}>
            <Link className="apercu-image" href={href} onClick={onOpen} tabIndex={-1} aria-hidden="true">
                <Thumb product={{ ...p, banner: p.art ?? p.banner }} sizes="372px" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {p.art && p.logo && <img className="apercu-logo" src={p.logo} alt="" />}
            </Link>
            <h3 className={p.art && p.logo ? 'cache' : undefined}>{p.title}</h3>
            <p className="apercu-faits"><span><BrandLogo name={p.platform} />{p.platform}</span><Stars value={stars(p)} sold={p.sold} /></p>
            {options ? <ul className="apercu-options">{options.items.slice(0, 4).map(o => <li key={o.product.id}><span>{o.name}</span><span className="prix">{show(o.product.price)}</span></li>)}</ul> : <p className="gris">{p.detail}</p>}
            <p className="apercu-prix"><span className="montant">{show(p.price)}<small>{unit}</small></span>{off > 0 && <><s className="prix"><span className="cache">Au lieu de </span>{show(p.oldPrice!)}</s><span className="remise">-{off}&nbsp;%</span></>}</p>
            <div className="apercu-boutons">
                <Link className="btn" href={href} onClick={onOpen}>Voir la fiche</Link>
                <button type="button" className="btn btn-calme" onClick={() => { addToCart(p); setAdded(true); }}>{added ? <><Check aria-hidden="true" />Ajouté</> : <><ShoppingCart aria-hidden="true" />Au panier</>}</button>
            </div>
        </aside>
    );
}

/** La recherche : rayons et options en haut, résultats à gauche, aperçu du produit visé à droite. Au téléphone, elle prend tout l’écran. */
export default function SearchDialog({ open, scope, onClose, products }: { open: boolean; scope: Section | ''; onClose: () => void; products: Product[] }) {
    const { show, full, unit, budgets } = useCurrency();
    const router = useRouter();
    const dialog = useRef<HTMLDialogElement>(null), field = useRef<HTMLInputElement>(null), body = useRef<HTMLDivElement>(null);
    const [f, setF] = useState<Filters>(NO_FILTERS);
    const [aim, setAim] = useState('');
    const [recent, setRecent] = useState<string[]>([]);
    const index = useMemo(() => buildIndex(products), [products]);
    useEffect(() => {
        if (open && !dialog.current?.open) { setF({ ...NO_FILTERS, rayon: scope }); setRecent(readSearches()); dialog.current?.showModal(); field.current?.focus(); }
        if (!open) dialog.current?.close();
    }, [open, scope]);
    const set = (change: Partial<Filters>) => { setF(now => ({ ...now, ...change })); setAim(''); body.current?.scrollTo(0, 0); };

    const { list, near, words, budget } = useMemo(() => search(index, f), [index, f]);
    /** Ce qui resterait si on changeait un seul filtre. */
    const count = (change: Partial<Filters>) => search(index, { ...f, ...change }).list.length;
    const platforms = useMemo(() => [...new Set(products.map(p => p.platform))], [products]);
    const best = useMemo(() => [...products].sort((a, b) => (b.sold ?? 0) - (a.sold ?? 0)).slice(0, 5), [products]);
    const filtered = !!(f.rayon || f.plateforme || f.budget || f.promo), idle = !f.q.trim() && !filtered;
    const shown = idle ? best : list.slice(0, SHOWN), aimed = shown.find(p => p.id === aim) ?? shown[0];
    const all = `/catalogue${toQuery(f)}`;

    const go = () => { saveSearch(f.q); onClose(); };
    const submit = () => {
        if (idle) return;
        if (list.length) { go(); router.push(list.length === 1 ? `/product/${list[0].slug}` : all); }
    };
    /** Les flèches passent du champ aux résultats, et y reviennent. */
    const onKey = (e: KeyboardEvent) => {
        const way = { ArrowDown: 1, ArrowUp: -1 }[e.key];
        if (!way || (e.target as Element).closest('.recherche-rayons, .recherche-options, .apercu-vif')) return;
        const links = [...body.current!.querySelectorAll<HTMLElement>('ul.trouves a')], i = links.indexOf(document.activeElement as HTMLElement);
        if (i < 0 && way < 0) return;
        e.preventDefault();
        (links[i + way] ?? (i + way < 0 ? field.current : links[i]))?.focus();
    };
    const row = (p: Product) => (
        <li key={p.id}><Link href={`/product/${p.slug}`} data-vise={p === aimed} onClick={go} onFocus={() => setAim(p.id)} onPointerMove={e => { if (e.pointerType === 'mouse' && p !== aimed) setAim(p.id); }}>
            <span><Thumb product={p} sizes="118px" /></span>
            <span><b><Marked text={p.title} words={words} /></b><small><BrandLogo name={p.platform} />{p.detail}</small>{!idle && <Stars value={stars(p)} />}</span>
            <span className="trouve-prix">{discount(p) > 0 && <span className="remise">-{discount(p)}&nbsp;%</span>}<b className="prix">{show(p.price)}</b><small>{unit}</small></span>
        </Link></li>
    );
    return (
        <dialog ref={dialog} className="recherche" aria-label="Chercher un produit" onClose={onClose} onKeyDown={onKey} onClick={e => { if (e.target === dialog.current) onClose(); }}>
            {open && <>
            <form role="search" onSubmit={e => { e.preventDefault(); submit(); }}>
                <Search aria-hidden="true" />
                <input ref={field} type="search" enterKeyHint="search" value={f.q} onChange={e => set({ q: e.target.value })} placeholder="Jeu, carte, studio, budget…" aria-label="Chercher un jeu, une carte, un studio ou un budget" autoComplete="off" autoCorrect="off" spellCheck={false} />
                {f.q && <button type="button" className="lien" onClick={() => { set({ q: '' }); field.current?.focus(); }}>Effacer</button>}
                <button type="button" className="btn btn-calme btn-icone" aria-label="Fermer la recherche" onClick={onClose}><X aria-hidden="true" /></button>
            </form>
            <div className="recherche-rayons" role="group" aria-label="Rayon">
                <button type="button" aria-pressed={!f.rayon} onClick={() => set({ rayon: '' })}>Tout<small>{count({ rayon: '' })}</small></button>
                {RAYONS.map(r => <button key={r.id} type="button" aria-pressed={f.rayon === r.id} disabled={f.rayon !== r.id && !count({ rayon: r.id })} onClick={() => set({ rayon: f.rayon === r.id ? '' : r.id })}>{r.name}<small>{count({ rayon: r.id })}</small></button>)}
            </div>
            <div className="recherche-options">
                <div role="group" aria-label="Plateforme">
                    {platforms.map(p => <button key={p} type="button" title={p} aria-label={p} aria-pressed={f.plateforme === p} disabled={f.plateforme !== p && !count({ plateforme: p })} onClick={() => set({ plateforme: f.plateforme === p ? '' : p })}><BrandLogo name={p} />{f.plateforme === p && p}</button>)}
                </div>
                <div role="group" aria-label={`Prix en ${unit}`}>
                    {budgets.slice(0, 3).map(b => <button key={b} type="button" aria-pressed={f.budget === b} disabled={f.budget !== b && !count({ budget: b })} onClick={() => set({ budget: f.budget === b ? 0 : b })}><span><span className="cache">Jusqu’à </span>≤ {show(b)}<span className="cache"> {unit}</span></span></button>)}
                </div>
                <button type="button" aria-pressed={f.promo} disabled={!f.promo && !count({ promo: true })} onClick={() => set({ promo: !f.promo })}><Tag aria-hidden="true" />En promotion</button>
            </div>
            <div className="recherche-corps">
                <div className="recherche-liste" ref={body}>
                    <p className="cache" aria-live="polite">{!idle && `${list.length} résultat${list.length > 1 ? 's' : ''}`}</p>
                    {idle ? (
                        <>
                            {recent.length > 0 ? <section>
                                <h2>Vos recherches<button type="button" className="lien" onClick={() => { clearSearches(); setRecent([]); field.current?.focus(); }}>Tout oublier</button></h2>
                                <div className="idees">{recent.map(q => <button key={q} type="button" onClick={() => set({ q })}><Clock aria-hidden="true" />{q}</button>)}</div>
                            </section> : <section><h2>Des idées</h2><div className="idees">{ideas(budgets[0], budgets[1], full).map(([name, change]) => <button key={name} type="button" onClick={() => set(change)}>{name}</button>)}</div></section>}
                            <section><h2>Les plus vendus</h2><ul className="trouves">{best.map(row)}</ul></section>
                        </>
                    ) : list.length ? (
                        <>
                            {(near || budget > 0) && <p className="recherche-note">{near ? <>Pas de titre exact. Le plus proche de «&nbsp;{f.q.trim()}&nbsp;» :</> : <>Budget compris : {full(budget)} au plus.</>}</p>}
                            <ul className="trouves">{shown.map(row)}</ul>
                            {list.length > 1 && <Link className="recherche-tout" href={all} onClick={go}>Voir les {list.length} résultats dans le catalogue<ArrowRight aria-hidden="true" /></Link>}
                        </>
                    ) : (
                        <div className="recherche-vide">
                            <h2>Rien {f.q.trim() ? <>pour «&nbsp;{f.q.trim()}&nbsp;»</> : 'avec ces filtres'}</h2>
                            <p>{filtered && f.q.trim() && count({ ...NO_FILTERS, q: f.q }) ? 'Il y a des résultats sans les filtres.' : 'Essayez le nom du jeu, de la console ou un budget, par exemple « steam 20 000 ».'}</p>
                            <button type="button" className="btn btn-calme" onClick={() => { set(filtered && f.q.trim() && count({ ...NO_FILTERS, q: f.q }) ? { ...NO_FILTERS, q: f.q } : NO_FILTERS); field.current?.focus(); }}>{filtered ? 'Enlever les filtres' : 'Recommencer'}</button>
                        </div>
                    )}
                </div>
                {aimed && <Preview key={aimed.id} product={aimed} onOpen={go} />}
            </div>
            </>}
        </dialog>
    );
}
