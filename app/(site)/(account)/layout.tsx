"use client";
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';

const PAGES = [
    { href: '/orders', label: 'Commandes', title: 'Vos commandes', rest: 'De la plus récente à la plus ancienne.' },
    { href: '/keys', label: 'Clés', title: 'Vos clés', rest: 'Chacune ne sert qu’une fois.' },
    { href: '/profile', label: 'Profil', title: 'Votre profil', rest: 'Rien d’autre que l’utile.' },
];

export default function AccountLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname(), router = useRouter();
    const page = PAGES.find(p => p.href === pathname) ?? PAGES[0];
    const signOut = async () => {
        await createClient().auth.signOut();
        router.push('/login');
        router.refresh();
    };
    return (
        <>
            <section><div className="cadre">
                <h1>{page.title} <span>{page.rest}</span></h1>
                <div className="compte-nav">
                    <nav aria-label="Mon compte">{PAGES.map(p => <Link key={p.href} href={p.href} aria-current={p === page ? 'page' : undefined}>{p.label}</Link>)}</nav>
                    <button type="button" className="btn btn-calme" onClick={signOut}>Se déconnecter</button>
                </div>
                {children}
            </div></section>
        </>
    );
}
