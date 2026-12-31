import { CSSProperties } from 'react';
import { decimal, money } from '@/lib/catalogue';

const STAR = 'M12 2.200l2.900 6.300 6.900.800-5.100 4.700 1.400 6.800L12 17.400l-6.100 3.400 1.400-6.800L2.200 9.300l6.900-.800Z';

/** Cinq étoiles remplies jusqu’à la note. */
export default function Stars({ value, sold, source, big }: { value: number; sold?: number; source?: string; big?: boolean }) {
    return (
        <span className="etoiles" data-grand={big}>
            {value > 0 && <>
                <span className="etoiles-ligne" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map(i => (
                        <svg key={i} viewBox="0 0 24 24" style={{ '--plein': Math.max(0, Math.min(1, value - i)) } as CSSProperties}><path d={STAR} /><path d={STAR} /></svg>
                    ))}
                </span>
                <span className="etoiles-note"><span className="cache">Note : </span>{decimal(value)}<span className="cache"> sur 5{source && `, ${source}`}</span></span>
            </>}
            {!!sold && <span className="etoiles-vendus">({money(sold)} vendus)</span>}
        </span>
    );
}
