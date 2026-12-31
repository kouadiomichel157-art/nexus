"use client";
import { PointerEvent, useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

interface Props { label: string; doneLabel: string; onDone: () => void; /** Rend faux pour refuser, par exemple si l’e-mail manque : le rond revient. */ check?: () => boolean; disabled?: boolean }

/** Glisser pour confirmer. Au-delà de 72 % c’est validé, avant le rond revient. Au clavier, Entrée suffit. */
export default function SlideButton({ label, doneLabel, onDone, check, disabled }: Props) {
    const rail = useRef<HTMLButtonElement>(null), knob = useRef<HTMLSpanElement>(null);
    const drag = useRef({ from: 0, x: 0, on: false });
    const [done, setDone] = useState(false);

    const max = () => (rail.current?.clientWidth ?? 60) - 60;
    const place = (x: number, animate = false) => {
        if (!knob.current) return;
        knob.current.style.transition = animate ? '' : 'none';
        knob.current.style.transform = `translateX(${x}px)`;
    };
    const finish = () => {
        if (done || disabled) return;
        if (check && !check()) { place(0, true); return; }
        setDone(true);
        place(max(), true);
        setTimeout(onDone, 420);
    };
    const start = (e: PointerEvent<HTMLButtonElement>) => {
        if (done || disabled) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = { from: e.clientX, x: 0, on: true };
    };
    const move = (e: PointerEvent) => {
        if (!drag.current.on) return;
        drag.current.x = Math.max(0, Math.min(max(), e.clientX - drag.current.from));
        place(drag.current.x);
    };
    const end = () => {
        if (!drag.current.on) return;
        drag.current.on = false;
        if (drag.current.x > max() * 0.72) finish(); else place(0, true);
    };
    return (
        <button ref={rail} type="button" className="glisser" disabled={disabled} data-ok={done}
            onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end}
            onClick={e => { if (e.detail === 0) finish(); }}>
            <span className="glisser-rond" ref={knob} aria-hidden="true">{done ? <Check /> : <ArrowRight />}</span>
            <span className="glisser-texte" aria-live="polite">{done ? doneLabel : label}</span>
        </button>
    );
}
