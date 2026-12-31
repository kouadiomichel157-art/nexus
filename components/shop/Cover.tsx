import Image from 'next/image';
import type { Product } from '@/lib/catalogue';
import BrandLogo from '@/components/ui/BrandLogo';

/** Les images ajoutées depuis l’administration peuvent venir de n’importe où : hors de cette liste, elles passent sans l’optimiseur. */
const OPTIMISED = /^https:\/\/(shared\.steamstatic\.com|shared\.cloudflare\.steamstatic\.com|cdn\.akamai\.steamstatic\.com|images\.unsplash\.com|images\.igdb\.com)\//;
export const optimised = (src: string) => src.startsWith('/') || OPTIMISED.test(src);

/** Ces illustrations portent déjà le logo de la marque. */
const SIGNED = /xbox|switch-online/;

/** Un bon pour les cartes, les abonnements et les logiciels : l’illustration de la marque s’il y en a une, son logo, et notre montant par-dessus. */
export function Voucher({ product, sizes = '300px' }: { product: Pick<Product, 'platform' | 'face' | 'title' | 'visual'>; sizes?: string }) {
    return (
        <span className="bon" data-image={!!product.visual} data-long={(product.face ?? product.title).length > 8} aria-hidden="true">
            {product.visual && <Image src={product.visual} alt="" fill sizes={sizes} />}
            {!SIGNED.test(product.visual ?? '') && <span className="bon-fond"><BrandLogo name={product.platform} /></span>}
            <b>{product.face ?? product.title}</b>
            <span>{product.platform}</span>
        </span>
    );
}

/** L’image paysage d’un produit. Le parent est positionné. */
export default function Banner({ product, sizes = "184px", priority }: { product: Product; sizes?: string; priority?: boolean }) {
    const src = product.banner ?? product.art ?? product.cover;
    return src ? <Image src={src} alt="" fill sizes={sizes} priority={priority} unoptimized={!optimised(src)} /> : <Voucher product={product} sizes={sizes} />;
}
export const Thumb = Banner;
