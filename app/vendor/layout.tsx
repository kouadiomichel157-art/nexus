import type { Metadata } from 'next';
import '@/styles/gestures.css';
import '@/styles/shop.css';
import '@/styles/pages.css';
import '@/styles/admin.css';
import Shell from '@/components/admin/Shell';

export const metadata: Metadata = { title: 'Espace vendeur', robots: { index: false, follow: false } };

export default function VendorLayout({ children }: { children: React.ReactNode }) {
    return <Shell login="/vendor/login" pages={[{ href: '/vendor', label: "Vue d’ensemble", short: 'Vue' }, { href: '/vendor/offers/new', label: 'Nouvelle offre' }]}>{children}</Shell>;
}
