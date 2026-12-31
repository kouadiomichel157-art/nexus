import type { Product } from './catalogue';
import { SELLERS } from './demo';

/** Une offre sur une fiche. `id` est l’identifiant de la ligne de panier : celui du produit, suivi de « @vendeur » hors stock de la boutique. */
export interface Offer {
    id: string;
    seller: string;
    /** Le stock de GhostMarket, toujours affiché en premier. */
    certified: boolean;
    price: number;
    region: string;
    /** Part d’avis positifs, en pour cent. */
    positive?: number;
    sales?: number;
    stock?: number;
}
export const SHOP = 'GhostMarket';

const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

/**
 * Le stock certifié de la boutique, puis les vendeurs d’exemple de `lib/demo.ts`. Les mêmes vendeurs suivent un produit
 * d’une édition à l’autre. Ils ne font pas la vente flash : leur prix part du prix normal, de 7 % en dessous à 11 % au-dessus.
 */
export function offersOf(p: Product): Offer[] {
    const own: Offer = { id: p.id, seller: SHOP, certified: true, price: p.price, region: p.region };
    if (!SELLERS.length || !p.price) return [own];
    const base = p.id.split(':')[0], seed = hash(base), usual = p.flashEnd && p.flashCut ? p.price / (1 - p.flashCut / 100) : p.price;
    return [own, ...Array.from({ length: 3 + (seed % 4) }, (_, i): Offer => {
        const s = SELLERS[(seed + i) % SELLERS.length], n = hash(`${s.id}/${base}`);
        return { id: `${p.id}@${s.id}`, seller: s.name, certified: false, price: Math.max(100, Math.round((usual * (93 + (n % 19))) / 1e4) * 100), region: p.region, positive: s.positive, sales: s.sales, stock: 2 + (n % 23) };
    })];
}

/** Le produit tel que ce vendeur le vend : c’est lui qui va au panier. */
export const soldBy = (p: Product, o: Offer): Product => (o.id === p.id ? p : { ...p, id: o.id, price: o.price, region: o.region, seller: o.certified ? undefined : o.seller, stock: o.stock, oldPrice: undefined, flashEnd: undefined });
