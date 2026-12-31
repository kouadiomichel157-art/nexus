import { PRODUCTS, type Product } from './catalogue';
import { withFlash } from './flash';
import { offersOf, soldBy } from './vendeurs';

/**
 * Ce qu’on peut choisir sur une fiche : l’édition d’un jeu, le montant d’une carte ou la durée d’un abonnement.
 * Les éditions sont celles que Steam vend le 31 décembre 2026. Leurs prix sont des EXEMPLES : le prix du produit, multiplié
 * par l’écart entre les éditions sur Steam. À remplacer par le vrai stock avant l’ouverture, comme le reste du catalogue.
 */
export interface Options { label: string; items: { name: string; product: Product }[] }

/** [identifiant, nom, prix de l’édition / prix du jeu seul] */
const EDITIONS: Record<string, [string, string, number][]> = {
    'forza-horizon-5': [['deluxe', 'Deluxe', 79.99 / 59.99], ['premium', 'Premium', 99.99 / 59.99]],
    'elden-ring': [['erdtree', 'Shadow of the Erdtree', 79.99 / 59.99]],
    'dragon-ball-sparking-zero': [['neo', 'Super Limit-Breaking NEO', 79.99 / 49.99], ['legendary', 'Legendary', 119.99 / 49.99]],
    'gta-v-enhanced': [['shark', 'Avec carte Great White Shark', 44.99 / 29.99]],
    'tekken-8': [['advanced', 'Advanced', 49.99 / 39.99], ['ultime', 'Ultime, saison 2', 89.99 / 39.99]],
    'red-dead-redemption-2': [['ultimate', 'Ultimate', 99.99 / 59.99]],
    'black-myth-wukong': [['deluxe', 'Deluxe', 69.99 / 59.99]],
    'hogwarts-legacy': [['deluxe', 'Deluxe', 69.99 / 59.99]],
    'clair-obscur-expedition-33': [['deluxe', 'Deluxe', 59.99 / 49.99]],
};
const BASE_NAME: Record<string, string> = { 'elden-ring': 'Jeu de base', 'gta-v-enhanced': 'Jeu seul' };

/** Montant en euros, prix d’exemple. Un montant déjà au catalogue renvoie vers son produit. */
const CARDS: Record<string, [number, number, string?][]> = {
    PlayStation: [[10, 7500], [20, 14500, 'carte-playstation-20'], [50, 35500, 'carte-playstation-50'], [100, 70000]],
    Steam: [[5, 4000], [10, 7500], [20, 14500, 'carte-steam-20'], [50, 35500]],
    Xbox: [[10, 7500], [25, 18000, 'carte-xbox-25'], [50, 35500]],
    Nintendo: [[15, 11000], [25, 18000, 'carte-nintendo-eshop-25'], [50, 35500]],
};
/** Durée en mois, prix d’exemple. */
const PLANS: Record<string, [number, number][]> = {
    'xbox-game-pass-ultimate-1-mois': [[1, 17000], [3, 48000]],
    'playstation-plus-essential-12-mois': [[1, 6500], [3, 17500], [12, 50000]],
    'nintendo-switch-online-12-mois': [[3, 6000], [12, 14500]],
    'ea-play-1-mois': [[1, 4500], [12, 27000]],
};

const round = (n: number) => Math.round(n / 500) * 500;

export function optionsOf(p: Product, all: Product[] = PRODUCTS): Options | null {
    if (EDITIONS[p.slug]) {
        const named = p.detail.match(/^Édition (\w+)/)?.[1] ?? BASE_NAME[p.slug] ?? 'Standard';
        return {
            label: 'Édition',
            items: [{ name: named, product: p }, ...EDITIONS[p.slug].map(([id, name, ratio]) => ({
                name,
                product: { ...p, id: `${p.id}:${id}`, detail: /^Avec/.test(name) ? `${name}, PC` : `Édition ${name}, PC`, price: round(p.price * ratio), oldPrice: p.oldPrice && round(p.oldPrice * ratio), sample: true },
            }))],
        };
    }
    if (p.section === 'cartes' && CARDS[p.platform]) return {
        label: 'Montant',
        items: CARDS[p.platform].map(([value, price, slug]) => ({
            name: `${value}\u00A0€`,
            product: slug === p.slug ? p : all.find(x => x.slug === slug) ?? { ...p, id: `${p.platform.toLowerCase()}:${value}`, title: p.title.replace(/\d+(?=.€)/, String(value)), face: `${value}\u00A0€`, price, oldPrice: undefined, flashEnd: undefined, sample: true },
        })),
    };
    if (PLANS[p.slug]) return {
        label: 'Durée',
        items: PLANS[p.slug].map(([months, price]) => {
            const face = `${months} mois`;
            return { name: face, product: face === p.face ? p : { ...p, id: `${p.id}:${months}`, detail: `Abonnement de ${face}`, face, price, oldPrice: undefined, flashEnd: undefined, sample: true } };
        }),
    };
    return null;
}

/** Retrouve une ligne de panier, édition et vendeur compris, au prix du jour. */
export function findById(id: unknown): Product | undefined {
    if (typeof id === 'string' && id.includes('@')) {
        const base = findById(id.split('@')[0]), offer = base && offersOf(base).find(o => o.id === id);
        return offer && soldBy(base, offer);
    }
    for (const raw of PRODUCTS) {
        const p = withFlash(raw), hit = p.id === id ? p : optionsOf(p, PRODUCTS.map(x => withFlash(x)))?.items.find(i => i.product.id === id)?.product;
        if (hit) return hit;
    }
}

/** Ce qui va avec un produit : la carte de la même boutique, l’extension, l’abonnement. */
const PAIRS: Record<string, string[]> = {
    'elden-ring': ['elden-ring-shadow-erdtree', 'carte-steam-20'], 'elden-ring-shadow-erdtree': ['elden-ring', 'carte-steam-20'],
    'fc-24-standard': ['ea-play-1-mois'], 'ea-play-1-mois': ['fc-24-standard'],
    'carte-playstation-20': ['playstation-plus-essential-12-mois'], 'carte-playstation-50': ['playstation-plus-essential-12-mois'], 'playstation-plus-essential-12-mois': ['carte-playstation-20'],
    'carte-xbox-25': ['xbox-game-pass-ultimate-1-mois'], 'xbox-game-pass-ultimate-1-mois': ['carte-xbox-25'],
    'carte-nintendo-eshop-25': ['nintendo-switch-online-12-mois'], 'nintendo-switch-online-12-mois': ['carte-nintendo-eshop-25'],
    'windows-11-famille': ['microsoft-365-personnel-12-mois'], 'microsoft-365-personnel-12-mois': ['windows-11-famille'],
};
const BUNDLES = ['pack-fortnite-chill-vibez', 'pack-fortnite-minty-legends', 'pack-fortnite-raptor-royale'];
export const pairsOf = (p: Product, all: Product[]) => (PAIRS[p.slug] ?? (p.section === 'fortnite' ? BUNDLES.filter(s => s !== p.slug).slice(0, 2) : p.section === 'jeux' && p.platform === 'Steam' ? ['carte-steam-20'] : [])).flatMap(s => all.filter(x => x.slug === s));
