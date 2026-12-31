"use client";
import { CSSProperties, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export interface NavPage { href: string; label: string; /** Mot plus court pour le téléphone. */ short?: string }

const useCurrent = (pages: NavPage[]) => { const pathname = usePathname(); return pages.findIndex(p => p.href === pathname); };

/** Les pages sur ordinateur : une pastille suit la souris et revient sur la page ouverte. */
export function PillNav({ pages }: { pages: NavPage[] }) {
    const current = useCurrent(pages);
    const [hover, setHover] = useState<number | null>(null);
    useEffect(() => setHover(null), [current]);
    const target = hover ?? current;
    return (
        <nav className="nav-haut" aria-label="Pages" data-vide={target < 0} style={{ '--n': pages.length, '--i': Math.max(0, target) } as CSSProperties} onPointerLeave={() => setHover(null)}>
            <i aria-hidden="true" />
            <div>
                {pages.map((p, i) => <Link key={p.href} href={p.href} aria-current={i === current ? 'page' : undefined} data-vise={i === target} onPointerEnter={() => setHover(i)}>{p.label}</Link>)}
            </div>
        </nav>
    );
}

/** Les mêmes pages au téléphone, sur une ligne toujours visible. */
export function LineNav({ pages }: { pages: NavPage[] }) {
    const current = useCurrent(pages);
    return (
        <nav className="nav-ligne" aria-label="Pages">
            <div>{pages.map((p, i) => <Link key={p.href} href={p.href} aria-current={i === current ? 'page' : undefined}>{p.short ?? p.label}</Link>)}</div>
        </nav>
    );
}
