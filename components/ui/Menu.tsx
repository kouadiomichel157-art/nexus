"use client";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Check, ChevronDown } from 'lucide-react';

interface Props<T extends string> { label: string; value: T; options: readonly { id: T; name: string; note?: string }[]; onChange: (id: T) => void; align?: 'debut' | 'fin'; className?: string }

/** La liste déroulante du site, à la place de celle du système. Flèches, Début, Fin, Entrée, Échap et première lettre fonctionnent. */
export default function Menu<T extends string>({ label, value, options, onChange, align = 'debut', className = '' }: Props<T>) {
    const [open, setOpen] = useState(false), [aimed, setAimed] = useState(0), id = useId(), box = useRef<HTMLDivElement>(null);
    const current = Math.max(0, options.findIndex(o => o.id === value));
    const show = () => { setAimed(current); setOpen(true); };
    const choose = (i: number) => { setOpen(false); if (options[i].id !== value) onChange(options[i].id); };
    useEffect(() => {
        if (!open) return;
        const away = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
        document.addEventListener('pointerdown', away);
        return () => document.removeEventListener('pointerdown', away);
    }, [open]);
    const onKey = (e: KeyboardEvent) => {
        if (e.ctrlKey || e.metaKey || e.altKey || e.key === 'Tab') return;
        const last = options.length - 1, stop = () => e.preventDefault();
        if (e.key === 'Escape') { if (open) { stop(); setOpen(false); } return; }
        if (e.key === 'Enter' || e.key === ' ') { stop(); return open ? choose(aimed) : show(); }
        const move = { ArrowDown: Math.min(aimed + 1, last), ArrowUp: Math.max(aimed - 1, 0), Home: 0, End: last }[e.key];
        if (move !== undefined) { stop(); return open ? setAimed(move) : show(); }
        if (e.key.length !== 1) return;
        const from = open ? aimed + 1 : current + 1, hit = options.findIndex((_, i) => options[(from + i) % options.length].name.toLowerCase().startsWith(e.key.toLowerCase()));
        if (hit >= 0) { if (!open) setOpen(true); setAimed((from + hit) % options.length); }
    };
    return (
        <div ref={box} className={`menu ${className}`} data-ouvert={open} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
            <button type="button" role="combobox" aria-label={label} aria-haspopup="listbox" aria-expanded={open} aria-controls={`${id}-l`} aria-activedescendant={open ? `${id}-${aimed}` : undefined} onClick={() => (open ? setOpen(false) : show())} onKeyDown={onKey}>
                <span>{options[current].name}</span><ChevronDown aria-hidden="true" />
            </button>
            <ul id={`${id}-l`} role="listbox" aria-label={label} hidden={!open} data-align={align}>
                {options.map((o, i) => (
                    <li key={o.id} id={`${id}-${i}`} role="option" aria-selected={i === current} data-vise={i === aimed} onPointerMove={() => setAimed(i)} onPointerDown={e => e.preventDefault()} onClick={() => choose(i)}>
                        <span>{o.name}</span>{o.note && <small>{o.note}</small>}<Check aria-hidden="true" />
                    </li>
                ))}
            </ul>
        </div>
    );
}
