"use client";
import { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { LineNav, PillNav, type NavPage } from '@/components/layout/PillNav';
import { Wordmark } from '@/components/ui/Logo';
import { createClient } from '@/utils/supabase/client';

/** Le cadre des espaces de gestion. La page de connexion s'affiche sans lui. */
export default function Shell({ pages, login, children }: { pages: NavPage[]; login: string; children: ReactNode }) {
    const pathname = usePathname(), router = useRouter();
    if (pathname === login) return <main id="contenu">{children}</main>;
    const signOut = async () => {
        await createClient().auth.signOut();
        router.push('/');
        router.refresh();
    };
    return (
        <>
            <a className="saut" href="#contenu">Aller au contenu</a>
            <header className="entete">
                <div className="cadre gestion-haut">
                    <Link href={pages[0].href} className="marque" aria-label="GhostMarket, vue d'ensemble"><Wordmark /></Link>
                    <PillNav pages={pages} />
                    <div className="entete-droite">
                        <Link href="/" className="btn btn-calme">Boutique</Link>
                        <button type="button" className="btn btn-calme btn-icone" aria-label="Se déconnecter" onClick={signOut}><LogOut aria-hidden="true" /></button>
                    </div>
                </div>
                <LineNav pages={pages} />
            </header>
            <main id="contenu" className="gestion"><div className="cadre">{children}</div></main>
        </>
    );
}
