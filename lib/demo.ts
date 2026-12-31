/**
 * DONNÉES D’EXEMPLE. La boutique n’a pas encore de vraies ventes : tout ce fichier est inventé pour montrer la mise en page.
 * Avant l’ouverture : passer DEMO à false. Les ventes, les avis et le stock d’exemple disparaissent alors du site.
 */
export const DEMO = true;

const sold: Record<string, number> = {
    'fc-24-standard': 1284, 'forza-horizon-5': 612, 'elden-ring': 947, 'dragon-ball-sparking-zero': 538, 'call-of-duty-modern-warfare-3': 421,
    'elden-ring-shadow-erdtree': 264, 'gta-v-enhanced': 1562, 'marvels-spider-man-2': 389, 'tekken-8': 476, 'red-dead-redemption-2': 1103,
    'god-of-war-ragnarok': 355, 'cyberpunk-2077': 718, 'black-myth-wukong': 402, 'hogwarts-legacy': 593, 'clair-obscur-expedition-33': 684, 'minecraft-java-bedrock': 1337,
    'carte-playstation-20': 2140, 'carte-playstation-50': 986, 'carte-steam-20': 1871, 'carte-xbox-25': 540, 'carte-nintendo-eshop-25': 318,
    'xbox-game-pass-ultimate-1-mois': 1426, 'playstation-plus-essential-12-mois': 803, 'nintendo-switch-online-12-mois': 227, 'ea-play-1-mois': 365,
    'windows-11-famille': 192, 'microsoft-365-personnel-12-mois': 148,
    'pack-fortnite-minty-legends': 1180, 'pack-fortnite-chill-vibez': 1040, 'pack-fortnite-raptor-royale': 905, 'pack-fortnite-darkest-grumblings': 512, 'pack-fortnite-shaka-surfin': 486, 'pack-fortnite-bee-positive': 463, 'pack-fortnite-the-ace': 744, 'pack-fortnite-crimson-warden': 398, 'pack-fortnite-heartbreak-royale': 372, 'pack-fortnite-rogue-alias': 341, 'pack-fortnite-graffiti-revolution': 287, 'pack-fortnite-mainframe-break': 264, 'pack-fortnite-voidlands-exile': 256, 'pack-fortnite-rogue-scout': 243, 'pack-fortnite-gilded-elites': 231, 'pack-fortnite-lava-legends': 206,
    'tenue-fortnite-forsworn-trooper': 198, 'pioche-fortnite-prickly-axe': 87,
};
export const SOLD: Record<string, number | undefined> = DEMO ? sold : {};

/** Note d’exemple des produits que Steam ne note pas : cartes, packs Fortnite, abonnements, logiciels. */
const notes: Record<string, number> = {
    'minecraft-java-bedrock': 4.8, 'carte-playstation-20': 4.8, 'carte-playstation-50': 4.7, 'carte-steam-20': 4.9, 'carte-xbox-25': 4.6, 'carte-nintendo-eshop-25': 4.3,
    'xbox-game-pass-ultimate-1-mois': 4.7, 'playstation-plus-essential-12-mois': 4.6, 'nintendo-switch-online-12-mois': 4.4, 'ea-play-1-mois': 4.2, 'windows-11-famille': 4.5, 'microsoft-365-personnel-12-mois': 4.4,
    'pack-fortnite-minty-legends': 4.8, 'pack-fortnite-chill-vibez': 4.7, 'pack-fortnite-raptor-royale': 4.8, 'pack-fortnite-darkest-grumblings': 4.5, 'pack-fortnite-shaka-surfin': 4.6, 'pack-fortnite-bee-positive': 4.5, 'pack-fortnite-the-ace': 4.7, 'pack-fortnite-crimson-warden': 4.6, 'pack-fortnite-heartbreak-royale': 4.4, 'pack-fortnite-rogue-alias': 4.5, 'pack-fortnite-graffiti-revolution': 4.4, 'pack-fortnite-mainframe-break': 4.3, 'pack-fortnite-voidlands-exile': 4.3, 'pack-fortnite-rogue-scout': 4.2, 'pack-fortnite-gilded-elites': 4.7, 'pack-fortnite-lava-legends': 4.6,
    'tenue-fortnite-forsworn-trooper': 4.4, 'pioche-fortnite-prickly-axe': 4.2,
};
export const NOTES: Record<string, number | undefined> = DEMO ? notes : {};

export interface Review { name: string; city: string; stars: number; slug: string; text: string }
export const REVIEWS: Review[] = DEMO ? [
    { name: 'Awa K.', city: 'Cocody', stars: 5, slug: 'fc-24-standard', text: "Payé avec Wave pendant la mi-temps, le jeu se téléchargeait avant la reprise." },
    { name: 'Junior D.', city: 'Yopougon', stars: 5, slug: 'carte-playstation-20', text: "La carte est passée du premier coup sur mon compte France." },
    { name: 'Mariam S.', city: 'Bouaké', stars: 4, slug: 'elden-ring', text: "Clé reçue vite. J’aurais aimé voir les frais Mobile Money plus tôt." },
    { name: 'Yann B.', city: 'Marcory', stars: 5, slug: 'gta-v-enhanced', text: "Moins cher que chez mon vendeur habituel, et la facture est arrivée avec." },
    { name: 'Fatou C.', city: 'San-Pédro', stars: 5, slug: 'xbox-game-pass-ultimate-1-mois', text: "Je reprends un mois à chaque vacances des enfants. Deux minutes à chaque fois." },
    { name: 'Serge A.', city: 'Treichville', stars: 3, slug: 'carte-nintendo-eshop-25', text: "J’avais pris la mauvaise région. Le support a répondu le lendemain." },
    { name: 'Inès T.', city: 'Plateau', stars: 5, slug: 'clair-obscur-expedition-33', text: "Acheté sur un coup de tête, fini en deux semaines. Rien à redire sur la clé." },
    { name: 'Koffi N.', city: 'Daloa', stars: 4, slug: 'windows-11-famille', text: "Licence activée sur mon PC portable. L’étape est bien expliquée." },
    { name: 'Rokia M.', city: 'Abobo', stars: 5, slug: 'minecraft-java-bedrock', text: "Cadeau d’anniversaire envoyé directement sur l’adresse de mon frère." },
    { name: 'Didier P.', city: 'Yamoussoukro', stars: 5, slug: 'red-dead-redemption-2', text: "Pris pendant la vente flash. Le compte à rebours m’a décidé." },
] : [];

/** Exemplaires réservés à une vente flash et déjà partis. */
export const flashStock = (slug: string) => { const total = 40, gone = 9 + ([...slug].reduce((s, c) => s + c.charCodeAt(0), 0) % 28); return DEMO ? { total, gone } : null; };

/** Vendeurs inventés, avec leur part d’avis positifs et leurs ventes. Les vrais viennent de la table `offers`. */
export const SELLERS: { id: string; name: string; positive: number; sales: number }[] = DEMO ? [
    { id: 'lagune', name: 'Lagune Play', positive: 99, sales: 8420 },
    { id: 'pixel', name: 'Kiosque Pixel', positive: 98, sales: 12350 },
    { id: 'baobab', name: 'Baobab Clés', positive: 97, sales: 3180 },
    { id: 'zone', name: 'Zone Manette', positive: 95, sales: 1940 },
    { id: 'nova', name: 'Nova Codes', positive: 99, sales: 26710 },
    { id: 'savane', name: 'Savane Gaming', positive: 93, sales: 640 },
    { id: 'harmattan', name: 'Harmattan Jeux', positive: 96, sales: 5230 },
] : [];
