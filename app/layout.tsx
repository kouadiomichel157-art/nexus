import type { Metadata, Viewport } from 'next';
import { Archivo } from 'next/font/google';
import './globals.css';
import '@/styles/base.css';
import { SITE } from '@/lib/site';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--archivo', display: 'swap' });

export const metadata: Metadata = {
    metadataBase: new URL(SITE.url),
    title: { default: `${SITE.name} : clés de jeux et cartes cadeaux en francs CFA`, template: `%s | ${SITE.name}` },
    description: "Clés de jeux PC, cartes PlayStation, Steam, Xbox et Nintendo, abonnements. Prix en francs CFA, paiement par Mobile Money, carte ou crypto.",
    openGraph: { type: 'website', locale: 'fr_CI', siteName: SITE.name, images: ['/partage.png'] },
    icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
};
export const viewport: Viewport = { themeColor: '#111111' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="fr" className={archivo.variable}>
            <body>{children}</body>
        </html>
    );
}
