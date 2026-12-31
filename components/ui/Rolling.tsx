import { CSSProperties } from 'react';
import { money } from '@/lib/catalogue';

/** Un montant dont chaque chiffre roule quand il change. Le vrai nombre reste lu et copié. */
export default function Rolling({ value }: { value: number }) {
    const text = money(value), chars = [...text];
    return (
        <span className="chiffres">
            <span className="cache">{text}</span>
            {chars.map((c, i) => /\d/.test(c)
                ? <i key={chars.length - i} aria-hidden="true" style={{ '--d': c, '--r': i } as CSSProperties} />
                : <u key={chars.length - i} aria-hidden="true" data-c={c} />)}
        </span>
    );
}
