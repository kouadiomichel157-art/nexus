import { money } from './catalogue';

/** Les prix sont fixés en francs CFA. Le dollar et l’euro sont des affichages, au taux de la boutique : c’est ici qu’on les change. */
export const DEVISES = {
    XOF: { name: 'FCFA', unit: 'FCFA', rate: 1, budgets: [10000, 20000, 30000, 40000] },
    USD: { name: 'USD', unit: '$', rate: 670, budgets: [15, 30, 45, 60] },
    EUR: { name: 'EUR', unit: '€', rate: 690, budgets: [15, 30, 45, 60] },
} as const;
export type Devise = keyof typeof DEVISES;
export const isDevise = (x: unknown): x is Devise => typeof x === 'string' && x in DEVISES;

/** Un montant en francs CFA, écrit dans la devise choisie, sans son unité. Les centimes disparaissent quand le compte est rond. */
export const convert = (fcfa: number, code: Devise) => {
    const { rate } = DEVISES[code];
    if (rate === 1) return money(fcfa);
    const cents = Math.round((fcfa / rate) * 100), rest = cents % 100;
    return money((cents - rest) / 100) + (rest ? `,${String(rest).padStart(2, '0')}` : '');
};
/** Les plafonds de prix proposés, ronds dans la devise choisie et rendus en francs CFA. */
export const budgetsOf = (code: Devise) => DEVISES[code].budgets.map(b => b * DEVISES[code].rate);
/** Tous les plafonds qu’une adresse du catalogue peut porter, quelle que soit la devise de qui l’a partagée. */
export const ALL_BUDGETS = (Object.keys(DEVISES) as Devise[]).flatMap(budgetsOf);
