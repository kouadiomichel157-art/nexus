"use client";
import { KeyboardEvent, useEffect, useRef, useState } from 'react';

/** Appui maintenu 0,9 s, pour un geste qui ne s’annule pas. Relâcher avant la fin ne fait rien. */
export default function HoldButton({ label, onDone }: { label: string; onDone: () => void }) {
    const timer = useRef<ReturnType<typeof setTimeout>>();
    const [held, setHeld] = useState(false);
    const hold = () => {
        if (timer.current) return;
        setHeld(true);
        timer.current = setTimeout(() => { release(); onDone(); }, 900);
    };
    const release = () => { clearTimeout(timer.current); timer.current = undefined; setHeld(false); };
    useEffect(() => () => clearTimeout(timer.current), []);
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hold(); } };
    return (
        <button type="button" className="btn btn-noir maintenir" data-tenu={held} onPointerDown={hold} onPointerUp={release} onPointerLeave={release} onPointerCancel={release}
            onBlur={release} onKeyDown={onKey} onKeyUp={release} onContextMenu={e => e.preventDefault()}>
            <i aria-hidden="true" /><span>{label}</span>
        </button>
    );
}
