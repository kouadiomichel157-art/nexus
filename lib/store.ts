import 'server-only';
import { cache } from 'react';
import { createClient } from '@supabase/supabase-js';
import { PRODUCTS, type Platform, type Product } from './catalogue';
import { withFlash } from './flash';
import { SHOP, offersOf, type Offer } from './vendeurs';

/**
 * Le catalogue affiché : les produits de `lib/catalogue.ts`, plus ceux ajoutés depuis l’administration (Supabase).
 * À slug égal, la base l’emporte. Si la base ne répond pas, la boutique continue avec `lib/catalogue.ts`.
 */
/** `offers` : les offres de la base. Absent pour un produit de `lib/catalogue.ts`, dont les vendeurs sont ceux d’exemple. */
export interface StoreProduct extends Product { offers?: Offer[] }

const PLATFORMS: Record<string, Platform> = { PC: 'PC', Xbox: 'Xbox', PSN: 'PlayStation', Nintendo: 'Nintendo', Software: 'Windows' };

const database = () => createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://mybnwwxabhwtbqpvxlfz.supabase.co',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_NgXTRGuE8CaCb8aVxmv-kg_wGdN7rsq',
    {
        auth: { persistSession: false, autoRefreshToken: false },
        global: { fetch: (input, init) => fetch(input, { ...init, signal: AbortSignal.timeout(3000), next: { revalidate: 300 } } as RequestInit) },
    },
);

async function fromDatabase(): Promise<StoreProduct[]> {
    try {
        const { data, error } = await database().from('products').select('*, offers(id, price, stock, region, is_nexus_official, profiles(username))');
        if (error || !data) return [];
        return data.map((row: any): StoreProduct => {
            const known = PRODUCTS.find(p => p.slug === row.slug);
            const offers: Offer[] = (row.offers ?? [])
                .filter((o: any) => o.price > 0 && o.stock !== 0)
                .map((o: any) => ({ id: `${row.id}@${o.id}`, price: o.price, region: o.region || 'Monde', certified: !!o.is_nexus_official, seller: o.is_nexus_official ? SHOP : o.profiles?.username || 'Vendeur', stock: o.stock ?? undefined }))
                // Le stock certifié d’abord, puis du moins cher au plus cher. La première offre est celle de la fiche.
                .sort((a: Offer, b: Offer) => Number(b.certified) - Number(a.certified) || a.price - b.price);
            if (offers[0]) offers[0].id = row.id;
            return {
                ...known,
                id: row.id,
                slug: row.slug,
                title: row.title,
                detail: known?.detail ?? (row.platform === 'Software' ? 'Licence' : 'Édition Standard'),
                section: known?.section ?? (row.platform === 'Software' ? 'logiciels' : 'jeux'),
                platform: known?.platform ?? PLATFORMS[row.platform] ?? 'PC',
                price: offers[0]?.price ?? known?.price ?? 0,
                region: offers[0]?.region ?? known?.region ?? 'Monde',
                description: row.description || known?.description || '',
                cover: row.image_url || known?.cover,
                art: row.cover_url || known?.art,
                released: known?.released ?? row.release_date ?? undefined,
                weekly: !!row.is_weekly_offer,
                seller: offers[0] && !offers[0].certified ? offers[0].seller : undefined,
                stock: offers[0]?.stock,
                offers,
            };
        });
    } catch {
        return [];
    }
}

/** Tous les produits, y compris ceux de la base qui n’ont pas encore d’offre (prix à 0). */
const getAll = cache(async (): Promise<StoreProduct[]> => {
    const added = await fromDatabase();
    return [...added, ...PRODUCTS.filter(p => !added.some(a => a.slug === p.slug)).map(p => withFlash(p))];
});

export const getCatalogue = cache(async (): Promise<Product[]> => (await getAll()).filter(p => p.price > 0).map(({ offers, ...p }) => ({ ...p, sellers: (offers ?? offersOf(p)).length })));
export const getProduct = async (slug: string) => (await getAll()).find(p => p.slug === slug);
