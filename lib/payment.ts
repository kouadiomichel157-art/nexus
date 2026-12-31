/** Moyens de paiement et frais, repris de la première version du site. */
export const METHODS = [
    { id: 'momo', name: 'Mobile Money', by: 'en Mobile Money', providers: 'Wave, Orange Money ou MTN', fee: 6.5, size: 1.4, marks: ['Wave', 'Orange Money', 'MTN MoMo'] },
    { id: 'card', name: 'Carte', by: 'par carte', providers: 'Visa ou Mastercard', fee: 4, marks: ['Visa', 'Mastercard'] },
    { id: 'crypto', name: 'Crypto', by: 'en crypto', providers: 'BTC, ETH, USDT ou TRX', fee: 4, marks: ['Bitcoin', 'Ethereum', 'USDT'] },
    { id: 'binance', name: 'Binance Pay', by: 'avec Binance Pay', providers: 'Depuis votre compte Binance', fee: 4, marks: ['Binance Pay'] },
] as const;
export type MethodId = (typeof METHODS)[number]['id'];

export const feeOf = (amount: number, id: MethodId) => Math.round(amount * ((METHODS.find(m => m.id === id) ?? METHODS[0]).fee / 100));

const METHOD_KEY = 'nexus_methode', ORDER_KEY = 'nexus_commande';

/** Le moyen choisi sur une fiche est gardé jusqu’au paiement, dans cet onglet seulement. */
export const saveMethod = (id: MethodId) => { try { sessionStorage.setItem(METHOD_KEY, id); } catch { /* stockage refusé */ } };
export const readMethod = (): MethodId => {
    try { const v = sessionStorage.getItem(METHOD_KEY); return METHODS.some(m => m.id === v) ? (v as MethodId) : 'momo'; } catch { return 'momo'; }
};

export interface PlacedOrder { id: string; email: string; total: number; method: string; items: { id: string; title: string; detail: string; platform: string; quantity: number; seller?: string }[] }
export const saveOrder = (o: PlacedOrder) => { try { sessionStorage.setItem(ORDER_KEY, JSON.stringify(o)); } catch { /* stockage refusé */ } };
export const readOrder = (): PlacedOrder | null => { try { return JSON.parse(sessionStorage.getItem(ORDER_KEY) ?? 'null'); } catch { return null; } };

/**
 * Codes promo d’essai, repris de la première version.
 * Ils sont lisibles dans le navigateur : à vérifier côté serveur avant d’encaisser de vrais paiements.
 */
const PROMOS: Record<string, (amount: number) => number> = {
    GHOST10: amount => Math.round(amount * 0.1),
    WELCOME: amount => Math.min(500, amount),
};
export const promoDiscount = (code: string, amount: number) => PROMOS[code]?.(amount) ?? 0;
export const promoExists = (code: string) => code in PROMOS;
