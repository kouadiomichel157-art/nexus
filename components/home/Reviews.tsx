import { CSSProperties } from 'react';
import Link from 'next/link';
import type { Product } from '@/lib/catalogue';
import { decimal } from '@/lib/catalogue';
import { REVIEWS } from '@/lib/demo';
import Stars from '@/components/ui/Stars';
import Rail from '@/components/shop/Rail';
import { Thumb } from '@/components/shop/Cover';

/** Les avis, juste avant le pied : la note, sa répartition, puis les mots des clients. */
export default function Reviews({ products }: { products: Product[] }) {
    if (!REVIEWS.length) return null;
    const mean = REVIEWS.reduce((s, r) => s + r.stars, 0) / REVIEWS.length;
    return (
        <section className="bloc cadre" aria-labelledby="titre-avis">
            <div className="avis-bloc">
                <div className="avis-haut">
                    <h2 id="titre-avis">Avis des clients <span>Avis d&apos;exemple, à remplacer par les vrais à l&apos;ouverture.</span></h2>
                    <div className="avis-note"><b className="montant">{decimal(mean)}</b><Stars value={mean} big /></div>
                    <dl>{[5, 4, 3].map(n => { const c = REVIEWS.filter(r => r.stars === n).length; return <div key={n}><dt>{n} étoiles</dt><dd><i style={{ '--part': c / REVIEWS.length } as CSSProperties} /><span>{c}</span></dd></div>; })}</dl>
                </div>
                <Rail label="Avis des clients">
                    {REVIEWS.map(r => {
                        const product = products.find(p => p.slug === r.slug);
                        return (
                            <li key={r.name} className="avis-carte">
                                <Stars value={r.stars} />
                                <p>{r.text}</p>
                                <small>{r.name}, {r.city}</small>
                                {product && <Link href={`/product/${product.slug}`}><span><Thumb product={product} sizes="92px" /></span>{product.title}</Link>}
                            </li>
                        );
                    })}
                </Rail>
            </div>
        </section>
    );
}
