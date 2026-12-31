"use client";
import { ReactNode, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/** Une rangée qui défile : au doigt, à la molette, ou avec les deux flèches. */
export default function Rail({ children, label }: { children: ReactNode; label: string }) {
    const list = useRef<HTMLUListElement>(null);
    const [edge, setEdge] = useState({ start: true, end: false });
    useEffect(() => {
        const el = list.current!;
        const read = () => {
            const start = el.scrollLeft < 8, end = el.scrollLeft + el.clientWidth > el.scrollWidth - 8;
            setEdge(was => (was.start === start && was.end === end ? was : { start, end }));
        };
        read();
        el.addEventListener('scroll', read, { passive: true });
        const ro = new ResizeObserver(read);
        ro.observe(el);
        return () => { el.removeEventListener('scroll', read); ro.disconnect(); };
    }, []);
    const go = (way: number) => list.current?.scrollBy({ left: way * list.current.clientWidth * 0.8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    return (
        <div className="rail" data-court={edge.start && edge.end}>
            <ul ref={list} aria-label={label}>{children}</ul>
            <button type="button" className="rail-fleche" aria-label="Voir avant" disabled={edge.start} onClick={() => go(-1)}><ChevronLeft aria-hidden="true" /></button>
            <button type="button" className="rail-fleche" aria-label="Voir la suite" disabled={edge.end} onClick={() => go(1)}><ChevronRight aria-hidden="true" /></button>
        </div>
    );
}
