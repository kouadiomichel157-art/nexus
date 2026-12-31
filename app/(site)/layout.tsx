import '@/styles/gestures.css';
import '@/styles/shop.css';
import '@/styles/pages.css';
import '@/styles/home.css';
import Providers from '../providers';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import AddedToast from '@/components/layout/AddedToast';
import { getCatalogue } from '@/lib/store';

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
    return (
        <Providers>
            <a className="saut" href="#contenu">Aller au contenu</a>
            <Header products={await getCatalogue()} />
            <main id="contenu">{children}</main>
            <Footer />
            <AddedToast />
        </Providers>
    );
}
