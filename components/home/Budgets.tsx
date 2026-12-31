import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { money, type Product } from '@/lib/catalogue';
import { optimised } from '@/components/shop/Cover';

const LIMITS = [20000, 30000, 40000];

/** Entrer par le prix : trois paquets de jaquettes qui s'ouvrent au survol. */
export default function Budgets({ products }: { products: Product[] }) {
    let floor = 0;
    return (
        <section className="bloc cadre" aria-labelledby="titre-budget">
            <div className="bloc-tete"><h2 id="titre-budget">Combien voulez-vous mettre ?</h2></div>
            <ul className="budgets">
                {LIMITS.map(limit => {
                    const under = products.filter(p => p.price <= limit), games = under.filter(p => p.cover && p.price > floor).sort((a, b) => (b.sold ?? 0) - (a.sold ?? 0)).slice(0, 3);
                    floor = limit;
                    return (
                        <li key={limit}><Link href={`/catalogue?budget=${limit}`}>
                            <span className="budget-texte"><small>Jusqu&apos;à</small><b>{money(limit)}</b><span>FCFA, {under.length} produits<ArrowRight aria-hidden="true" /></span></span>
                            <span className="eventail" aria-hidden="true">{games.map(g => <span key={g.id}><Image src={g.cover!} alt="" fill sizes="150px" unoptimized={!optimised(g.cover!)} /></span>)}</span>
                        </Link></li>
                    );
                })}
            </ul>
        </section>
    );
}
