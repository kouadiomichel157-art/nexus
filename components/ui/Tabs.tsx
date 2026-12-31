"use client";
import { CSSProperties, KeyboardEvent, useRef } from 'react';
import PayMark from './PayMark';

interface Props<T extends string> { label: string; options: readonly { id: T; name: string; /** Largeur relative, 1 par défaut. */ size?: number; /** Logos de paiement au-dessus du nom. */ marks?: readonly string[] }[]; value: T; onChange: (id: T) => void }

/** Onglet glissant : une seule pastille se déplace. Flèches au clavier. */
export default function Tabs<T extends string>({ label, options, value, onChange }: Props<T>) {
    const buttons = useRef<(HTMLButtonElement | null)[]>([]);
    const index = Math.max(0, options.findIndex(o => o.id === value));
    const sizes = options.map(o => o.size ?? 1), total = sizes.reduce((a, b) => a + b, 0), before = sizes.slice(0, index).reduce((a, b) => a + b, 0);
    const onKey = (e: KeyboardEvent) => {
        const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!step) return;
        e.preventDefault();
        const next = (index + step + options.length) % options.length;
        onChange(options[next].id);
        buttons.current[next]?.focus();
    };
    return (
        <div className="onglet" role="radiogroup" aria-label={label} onKeyDown={onKey} style={{ '--cols': sizes.map(s => `minmax(0, ${s}fr)`).join(' '), '--part': sizes[index] / total, '--i': before / sizes[index] } as CSSProperties}>
            <i aria-hidden="true" />
            {options.map((o, i) => (
                <button key={o.id} ref={el => { buttons.current[i] = el; }} type="button" role="radio" aria-checked={i === index} tabIndex={i === index ? 0 : -1} onClick={() => onChange(o.id)}>{o.marks && <span className="onglet-logos">{o.marks.map(m => <PayMark key={m} name={m} />)}</span>}{o.name}</button>
            ))}
        </div>
    );
}
