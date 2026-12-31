import type { Metadata } from 'next';
import '@/styles/gestures.css';
import '@/styles/shop.css';
import '@/styles/pages.css';
import '@/styles/admin.css';
import Shell from '@/components/admin/Shell';

export const metadata: Metadata = { title: 'Administration', robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return <Shell login="/admin/login" pages={[{ href: '/admin', label: "Vue d’ensemble", short: 'Vue' }, { href: '/admin/products', label: 'Catalogue' }, { href: '/admin/stock', label: 'Stock' }, { href: '/admin/offers/new', label: 'Nouvelle offre', short: 'Offre' }]}>{children}</Shell>;
}
