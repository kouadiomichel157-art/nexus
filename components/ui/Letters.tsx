import { CSSProperties } from 'react';

/** Le titre de l'accueil : ses mots apparaissent l'un après l'autre, une seule fois, sans JavaScript. */
export default function Letters({ text }: { text: string }) {
    return <span className="mots">{text.split(' ').map((w, i) => <i key={i} style={{ '--n': i } as CSSProperties}>{w}{' '}</i>)}</span>;
}
