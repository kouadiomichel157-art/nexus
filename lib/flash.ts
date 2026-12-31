import { PRODUCTS, type Product } from './catalogue';

/**
 * La vente flash du jour. Chaque jour à minuit (heure d’Abidjan, UTC), six autres produits prennent la place
 * et les précédents reviennent vraiment à leur prix : le compte à rebours dit donc vrai.
 * Seuls les produits de `lib/catalogue.ts` y passent, jamais les offres des vendeurs, ni les logiciels, ni Fortnite.
 */
const DAY = 864e5, SIZE = 6, CUT = [12, 10, 15, 12, 10, 15];
const POOL = PRODUCTS.filter(p => p.section !== 'logiciels' && p.section !== 'fortnite');

export const flashSlugs = (now = Date.now()) => {
    const start = (Math.floor(now / DAY) * SIZE) % POOL.length;
    return Array.from({ length: SIZE }, (_, i) => POOL[(start + i) % POOL.length].slug);
};
export function withFlash<T extends Product>(product: T, now = Date.now()): T {
    const rank = flashSlugs(now).indexOf(product.slug);
    if (rank < 0) return product;
    const price = Math.round((product.price * (1 - CUT[rank] / 100)) / 100) * 100;
    return { ...product, price, flashCut: CUT[rank], oldPrice: product.oldPrice ?? product.price, flashEnd: (Math.floor(now / DAY) + 1) * DAY };
}
