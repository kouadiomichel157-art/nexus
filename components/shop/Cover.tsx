import Image from 'next/image';
import type { Product } from '@/lib/catalogue';
import BrandLogo from '@/components/ui/BrandLogo';

/** Les images ajoutées depuis l’administration peuvent venir de n’importe où : hors de cette liste, elles passent sans l’optimiseur. */
const OPTIMISED = /^https:\/\/(shared\.steamstatic\.com|shared\.cloudflare\.steamstatic\.com|cdn\.akamai\.steamstatic\.com|images\.unsplash\.com|images\.igdb\.com)\//;
export const optimised = (src: string) => src.startsWith('/') || OPTIMISED.test(src);

/** Un bon avec le logo de la marque : pour les cartes, les abonnements et les logiciels, qui n’ont pas de jaquette. */
export function Voucher({ product }: { product: Pick<Product, 'platform' | 'face' | 'title'> }) {
    return (
        <span className="bon" data-long={(product.face ?? product.title).length > 8} aria-hidden="true">
            <span className="bon-fond"><BrandLogo name={product.platform} /></span>
            <b>{product.face ?? product.title}</b>
            <span>{product.platform}</span>
        </span>
    );
}

/** L’image paysage d’un produit. Le parent est positionné. */
export default function Banner({ product, sizes = "184px", priority }: { product: Product; sizes?: string; priority?: boolean }) {
    const src = product.banner ?? product.art ?? product.cover;
    return src ? <Image src={src} alt="" fill sizes={sizes} priority={priority} unoptimized={!optimised(src)} /> : <Voucher product={product} />;
}
export const Thumb = Banner;
