import { ReactNode } from 'react';
import Image from 'next/image';
import { bySlugs } from '@/lib/catalogue';

/** Pages de connexion : une affiche avec le titre, et le formulaire à côté. */
export default function AuthShell({ title, rest, game, children }: { title: string; rest: string; game: string; children: ReactNode }) {
    const [art] = bySlugs(game);
    return (
        <section className="connexion">
            <div className="cadre">
                <div className="connexion-affiche">
                    <Image src={art.art!} alt="" fill priority sizes="(max-width: 900px) 100vw, 860px" style={{ objectPosition: art.focus }} />
                    <h1>{title.replace(/\.$/, '')} <span>{rest}</span></h1>
                </div>
                <div className="connexion-fiche">{children}</div>
            </div>
        </section>
    );
}
