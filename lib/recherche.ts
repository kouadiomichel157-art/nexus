import { discount, stars, type Product, type Section } from './catalogue';

/**
 * L’index de recherche. Il se construit dans le navigateur à partir du catalogue déjà chargé, sans service extérieur.
 * Il comprend les surnoms (« gta 5 », « psn »), les accents oubliés, une faute de frappe et un budget écrit en chiffres (« steam 20000 »).
 */
export interface Filters { q: string; rayon: Section | ''; plateforme: string; budget: number; genre: string; promo: boolean }
export const NO_FILTERS: Filters = { q: '', rayon: '', plateforme: '', budget: 0, genre: '', promo: false };
export const RAYONS: { id: Section; name: string }[] = [{ id: 'jeux', name: 'Jeux' }, { id: 'fortnite', name: 'Fortnite' }, { id: 'cartes', name: 'Cartes cadeaux' }, { id: 'abonnements', name: 'Abonnements' }, { id: 'logiciels', name: 'Logiciels' }];

/** Sans accents, majuscules ni apostrophes. */
export const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

const NICKNAMES: Record<string, string> = {
    'gta-v-enhanced': 'gta 5 gta5 gtav rockstar', 'fc-24-standard': 'fifa fc24 foot football ea fc', 'call-of-duty-modern-warfare-3': 'cod mw3 warzone fps', 'red-dead-redemption-2': 'rdr rdr2 western cowboy',
    'elden-ring-shadow-erdtree': 'dlc extension', 'dragon-ball-sparking-zero': 'dbz dbsz budokai tenkaichi manga combat', 'marvels-spider-man-2': 'spiderman araignee', 'god-of-war-ragnarok': 'gow kratos',
    'cyberpunk-2077': 'cp77', 'hogwarts-legacy': 'harry potter poudlard', 'clair-obscur-expedition-33': 'e33', 'forza-horizon-5': 'fh5 voiture course', 'tekken-8': 'combat', 'black-myth-wukong': 'singe',
    'carte-steam-20': 'wallet porte monnaie', 'xbox-game-pass-ultimate-1-mois': 'gamepass gpu', 'playstation-plus-essential-12-mois': 'ps plus psplus', 'nintendo-switch-online-12-mois': 'nso',
    'windows-11-famille': 'win11 licence microsoft', 'microsoft-365-personnel-12-mois': 'office word excel powerpoint', 'minecraft-java-bedrock': 'mojang cube',
};
const PLATFORM_WORDS: Record<string, string> = { PlayStation: 'psn ps ps4 ps5 sony', Nintendo: 'switch eshop', Xbox: 'microsoft series', 'EA app': 'origin', Steam: 'pc valve', Minecraft: 'pc', Windows: 'pc', 'Epic Games': 'pc' };
const SECTION_WORDS: Record<Section, string> = { jeux: 'jeu jeux cle', fortnite: 'fortnite pack packs skin skins tenue tenues battle royale epic', cartes: 'carte cartes cadeau cadeaux gift credit recharge', abonnements: 'abonnement abonnements abo', logiciels: 'logiciel logiciels licence' };
const FILLER = new Set(['de', 'du', 'la', 'le', 'les', 'un', 'une', 'des', 'en', 'et', 'pour', 'sur', 'a', 'of', 'the', 'fcfa', 'f', 'cfa', 'moins', 'max', 'jusqua']);

interface Entry { product: Product; fields: [string[], number][]; words: Set<string> }
export function buildIndex(products: Product[]): Entry[] {
    return products.map(p => {
        const split = (s?: string) => plain(s ?? '').split(' ').filter(Boolean);
        const fields: [string[], number][] = [
            [split(p.title), 10], [split(NICKNAMES[p.slug]), 9], [split(`${p.platform} ${PLATFORM_WORDS[p.platform] ?? ''}`), 6],
            [split(SECTION_WORDS[p.section]), 5], [split(p.genres?.join(' ')), 4], [split(`${p.developer ?? ''} ${p.publisher ?? ''}`), 3], [split(`${p.detail} ${p.region} ${p.vbucks ? `${p.vbucks} vbucks vbuck` : ''} ${p.contents?.join(' ') ?? ''}`), 2],
        ];
        return { product: p, fields, words: new Set(fields.flatMap(([w]) => w)) };
    });
}

/** Nombre de lettres à changer pour passer d’un mot à l’autre, deux lettres inversées comptant pour une. S’arrête dès que `max` est dépassé. */
function distance(a: string, b: string, max: number) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let before: number[] = [], last = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
        const row = [i];
        for (let j = 1; j <= b.length; j++) {
            row[j] = Math.min(last[j] + 1, row[j - 1] + 1, last[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
            if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], before[j - 2] + 1);
        }
        if (Math.min(...row) > max) return max + 1;
        before = last; last = row;
    }
    return last[b.length];
}
function match(entry: Entry, word: string) {
    let best = 0, near = false;
    for (const [words, weight] of entry.fields) for (const w of words) {
        const s = w === word ? weight * 3 : w.startsWith(word) ? weight * 2 : word.length > 2 && w.includes(word) ? weight : 0;
        if (s > best) { best = s; near = false; }
    }
    if (best || word.length < 4 || /^\d+$/.test(word)) return { best, near };
    const max = word.length > 6 ? 2 : 1;
    for (const [words, weight] of entry.fields.slice(0, 3)) for (const w of words) {
        const d = distance(word, w.length > word.length + 1 ? w.slice(0, word.length) : w, max);
        if (d <= max && weight / (d + 1) > best) { best = weight / (d + 1); near = true; }
    }
    return { best, near };
}

/** Sépare « steam 20000 » en mots et budget. Un nombre qui fait partie d’un titre (2077) reste un mot. */
export function read(q: string, index: Entry[]) {
    const joined = q.replace(/(\d)[\s\u00A0\u202F.](?=\d{3}(?!\d))/g, '$1');
    let budget = 0;
    const words = plain(joined).split(' ').filter(w => {
        if (!w || FILLER.has(w)) return false;
        if (/^\d{4,6}$/.test(w) && !index.some(e => e.words.has(w))) { budget = Number(w); return false; }
        return true;
    });
    return { words, budget };
}

export interface Found { list: Product[]; /** Aucun mot exact : ce sont les titres les plus proches. */ near: boolean; words: string[]; budget: number }
export function search(index: Entry[], f: Filters): Found {
    const { words, budget } = read(f.q, index), limit = Math.min(f.budget || Infinity, budget || Infinity);
    let near = false;
    const scored = index.flatMap(e => {
        const p = e.product;
        if ((f.rayon && p.section !== f.rayon) || (f.plateforme && p.platform !== f.plateforme) || p.price > limit || (f.genre && !p.genres?.includes(f.genre)) || (f.promo && !discount(p))) return [];
        let score = 0, guessed = false;
        for (const w of words) { const m = match(e, w); if (!m.best) return []; score += m.best; guessed ||= m.near; }
        return [{ p, score, guessed }];
    });
    const exact = scored.filter(s => !s.guessed), kept = exact.length ? exact : scored;
    near = words.length > 0 && !exact.length && scored.length > 0;
    kept.sort((a, b) => b.score - a.score || (b.p.sold ?? 0) - (a.p.sold ?? 0) || stars(b.p) - stars(a.p));
    return { list: kept.map(s => s.p), near, words, budget };
}

/** L’adresse du catalogue avec ces filtres. */
export function toQuery(f: Partial<Filters>) {
    const u = new URLSearchParams();
    if (f.q?.trim()) u.set('q', f.q.trim());
    if (f.rayon) u.set('rayon', f.rayon);
    if (f.plateforme) u.set('plateforme', f.plateforme);
    if (f.budget) u.set('budget', String(f.budget));
    if (f.genre) u.set('genre', f.genre);
    if (f.promo) u.set('promo', '1');
    const s = u.toString();
    return s ? `?${s}` : '';
}

const RECENT = 'nexus_recherches';
export const readSearches = (): string[] => { try { const v = JSON.parse(localStorage.getItem(RECENT) ?? '[]'); return Array.isArray(v) ? v.filter(x => typeof x === 'string').slice(0, 6) : []; } catch { return []; } };
export const saveSearch = (q: string) => { const v = q.trim(); if (v.length < 2) return; try { localStorage.setItem(RECENT, JSON.stringify([v, ...readSearches().filter(x => plain(x) !== plain(v))].slice(0, 6))); } catch { /* stockage refusé */ } };
export const clearSearches = () => { try { localStorage.removeItem(RECENT); } catch { /* stockage refusé */ } };
