import type { Product } from '@/lib/catalogue';
import { getCatalogue } from '@/lib/store';
import Letters from '@/components/ui/Letters';
import PayLogos from '@/components/ui/PayLogos';
import HeroCarousel from '@/components/home/HeroCarousel';
import Brands from '@/components/home/Brands';
import Fortnite from '@/components/home/Fortnite';
import FlashSale from '@/components/home/FlashSale';
import TopSales from '@/components/home/TopSales';
import GiftCards from '@/components/home/GiftCards';
import Budgets from '@/components/home/Budgets';
import Steps from '@/components/home/Steps';
import Reviews from '@/components/home/Reviews';
import Recent from '@/components/shop/Recent';

export const revalidate = 300;

const FRONT = ['gta-v-enhanced', 'pack-fortnite-minty-legends', 'clair-obscur-expedition-33', 'elden-ring', 'pack-fortnite-chill-vibez', 'cyberpunk-2077', 'fc-24-standard', 'pack-fortnite-the-ace', 'red-dead-redemption-2'];
const CREDIT = ['carte-playstation-20', 'carte-steam-20', 'xbox-game-pass-ultimate-1-mois', 'carte-nintendo-eshop-25', 'playstation-plus-essential-12-mois', 'ea-play-1-mois', 'carte-xbox-25', 'nintendo-switch-online-12-mois'];

export default async function Home() {
    const products = await getCatalogue();
    const pick = (slugs: string[]) => slugs.flatMap((s): Product[] => products.filter(p => p.slug === s));
    /** Les produits cochés dans l’administration ouvrent le carrousel. */
    const weekly = products.filter(p => p.weekly).map(p => ({ ...p, art: p.art ?? p.banner ?? p.cover }));
    const front = [...weekly, ...pick(FRONT).filter(p => !p.weekly)].filter(p => p.art).slice(0, 9);
    const flash = products.filter(p => p.flashEnd);
    return (
        <>
            <HeroCarousel games={front} />
            <div className="cadre accroche">
                <div>
                    <h1><Letters text={'Vos jeux se paient comme le reste\u00A0: en Mobile\u00A0Money'} /></h1>
                    <p>Clés de jeux, packs Fortnite, cartes cadeaux et abonnements, en francs CFA, en dollars ou en euros. <span className="seul-ordi">Le code arrive par e-mail, sans compte à créer.</span></p>
                </div>
                <PayLogos only={5} />
            </div>
            <Brands products={products} />
            <Fortnite products={products.filter(p => p.section === 'fortnite')} />
            <FlashSale products={flash} />
            <TopSales products={products.filter(p => p.section === 'jeux')} />
            <GiftCards products={pick(CREDIT)} />
            <Budgets products={products} />
            <Steps />
            <Recent products={products} />
            <Reviews products={products} />
        </>
    );
}
