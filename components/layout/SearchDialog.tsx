"use client";
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Search, X } from 'lucide-react';
import { money, type Product } from '@/lib/catalogue';
import { Thumb } from '@/components/shop/Cover';

/** Sans accents ni majuscules, pour que « edition » trouve « Édition ». */
const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const START = ['gta-v-enhanced', 'carte-playstation-20', 'xbox-game-pass-ultimate-1-mois', 'elden-ring', 'fc-24-standard', 'minecraft-java-bedrock'];

export default function SearchDialog({ open, onClose, products }: { open: boolean; onClose: () => void; products: Product[] }) {
    const dialog = useRef<HTMLDialogElement>(null);
    const [query, setQuery] = useState('');
    useEffect(() => {
        if (open && !dialog.current?.open) { setQuery(''); dialog.current?.showModal(); }
        if (!open) dialog.current?.close();
    }, [open]);
    const results = useMemo(() => {
        const words = plain(query).split(/\s+/).filter(Boolean);
        return words.length ? products.filter(p => { const t = plain(`${p.title} ${p.detail} ${p.platform} ${p.section}`); return words.every(w => t.includes(w)); }).slice(0, 12) : START.flatMap(s => products.find(p => p.slug === s) ?? []);
    }, [query, products]);
    return (
        <dialog ref={dialog} className="recherche" aria-label="Chercher un produit" onClose={onClose} onClick={e => { if (e.target === dialog.current) onClose(); }}>
            <form onSubmit={e => { e.preventDefault(); dialog.current?.querySelector<HTMLAnchorElement>('li a')?.click(); }}>
                <Search aria-hidden="true" />
                <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Un jeu, une carte, une plateforme" aria-label="Un jeu, une carte, une plateforme" autoComplete="off" autoFocus />
                <button type="button" className="btn btn-calme btn-icone" aria-label="Fermer la recherche" onClick={onClose}><X aria-hidden="true" /></button>
            </form>
            <p className="cache" aria-live="polite">{query && `${results.length} résultat${results.length > 1 ? 's' : ''}`}</p>
            {results.length > 0
                ? <ul>{results.map(p => (
                    <li key={p.id}><Link href={`/product/${p.slug}`} onClick={onClose}>
                        <span><Thumb product={p} sizes="92px" /></span>
                        <span><b>{p.title}</b><small>{p.detail}, {p.platform}</small></span>
                        <span className="prix">{money(p.price)} FCFA</span>
                    </Link></li>
                ))}</ul>
                : <p>Rien au nom de « {query} ». Essayez le nom du jeu ou celui de la console.</p>}
        </dialog>
    );
}
