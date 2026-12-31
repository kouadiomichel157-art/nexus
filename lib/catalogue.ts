/**
 * Catalogue de la boutique.
 * `sample: true` : produit et prix d’exemple, à remplacer par le vrai stock avant l’ouverture.
 */
import { STEAM_DATA } from './steam';
import { NOTES, SOLD } from './demo';
import { FORTNITE } from './fortnite';

export type Platform = 'Steam' | 'EA app' | 'PlayStation' | 'Xbox' | 'Nintendo' | 'Windows' | 'Minecraft' | 'Epic Games' | 'PC';
export type Section = 'jeux' | 'fortnite' | 'cartes' | 'abonnements' | 'logiciels';

export interface Product {
    id: string;
    slug: string;
    title: string;
    /** Ce qu’on achète exactement : édition, valeur ou durée. */
    detail: string;
    section: Section;
    platform: Platform;
    price: number;
    oldPrice?: number;
    /** Zone où le code s’active. */
    region: string;
    description: string;
    /** Jaquette verticale officielle. Sans elle, le produit s’affiche en ticket. */
    cover?: string;
    /** Image paysage avec le nom du jeu, pour les cartes. */
    banner?: string;
    /** Numéro du jeu sur Steam. */
    app?: number;
    /** Le vrai logo du jeu, repris de Steam et rogné au plus près. Celui de Forza, noir, est passé en blanc. */
    logo?: string;
    /** Extrait vidéo officiel de quelques secondes, sans son. */
    clip?: string;
    /** L’extrait a des bandes noires en haut et en bas : il est agrandi pour les cacher. */
    clipWide?: boolean;
    shots?: string[];
    genres?: string[];
    /** Avis des joueurs sur Steam. */
    rating?: { up: number; down: number };
    /** Note des clients de la boutique, quand Steam ne note pas le produit. */
    note?: number;
    /** Exemplaires vendus par la boutique. */
    sold?: number;
    /** Fin de la vente flash, en millisecondes. Absent hors vente flash. */
    flashEnd?: number;
    /** Grande illustration sans texte. */
    art?: string;
    /** Point de l’illustration à garder visible, en CSS object-position. */
    focus?: string;
    /** Illustration officielle d’une carte ou d’un abonnement, sans montant : le site écrit le sien par-dessus. */
    visual?: string;
    /** V-Bucks compris dans un pack Fortnite. */
    vbucks?: number;
    /** Les V-Bucks se gagnent en terminant les quêtes du pack. */
    quest?: boolean;
    /** Ce que le pack contient, avec les noms français du jeu. */
    contents?: string[];
    /** Le grand texte du ticket : une valeur ou une durée. */
    face?: string;
    developer?: string;
    publisher?: string;
    released?: string;
    sample?: boolean;
    /** Coché dans l’administration : passe en premier sur l’accueil. */
    weekly?: boolean;
    /** Remise de la vente flash, en pour cent. */
    flashCut?: number;
    /** Vendeur indépendant. Absent : stock certifié GhostMarket. */
    seller?: string;
    /** Exemplaires restants chez ce vendeur, quand on le sait. */
    stock?: number;
    /** Nombre de vendeurs sur la fiche, boutique comprise. */
    sellers?: number;
}

const STEAM = 'https://shared.steamstatic.com/store_item_assets/steam/apps';
const WIDE_CLIPS = [1174180, 1551360, 2519060, 3240220];
/** Tout ce que Steam publie sur un jeu. */
const steamInfo = (app: number) => {
    const { up, down, clip, shots, logo, genres } = STEAM_DATA[app];
    return { app, banner: `${STEAM}/${app}/header.jpg`, logo: logo ? `/jeux/${app}.webp` : undefined, clip, clipWide: WIDE_CLIPS.includes(app), shots, genres, rating: { up, down } };
};
const steamArt = (app: number, focus = '50% 30%') => ({
    ...steamInfo(app),
    cover: `${STEAM}/${app}/library_600x900_2x.jpg`,
    art: `${STEAM}/${app}/library_hero.jpg`,
    focus,
});

const LIST: Product[] = [
    {
        id: '1', slug: 'fc-24-standard', title: 'EA SPORTS FC 24', detail: 'Édition Standard, PC', section: 'jeux', platform: 'EA app',
        price: 35000, oldPrice: 45000, region: 'Monde', ...steamArt(2195250, '38% 0%'),
        description: 'Plus de 19 000 joueurs sous licence, 700 équipes et 30 championnats. Carrière, clubs et matchs en ligne sur PC.',
        developer: 'EA Canada', publisher: 'Electronic Arts', released: '29 septembre 2023',
    },
    {
        id: 'forza', slug: 'forza-horizon-5', title: 'Forza Horizon 5', detail: 'Édition Standard, PC', section: 'jeux', platform: 'Steam',
        price: 30000, oldPrice: 38000, region: 'Monde', ...steamArt(1551360, '72% 60%'), sample: true,
        description: 'Un festival de course à travers le Mexique : désert, jungle, volcan et des centaines de voitures à conduire seul ou en ligne.',
        developer: 'Playground Games', publisher: 'Xbox Game Studios', released: '9 novembre 2021',
    },
    {
        id: 'elden', slug: 'elden-ring', title: 'Elden Ring', detail: 'Jeu de base, PC', section: 'jeux', platform: 'Steam',
        price: 32000, region: 'Monde', ...steamArt(1245620, '42% 50%'), sample: true,
        description: "Un monde ouvert à explorer à cheval, des donjons à fouiller et des boss qui demandent de la patience. Seul ou à plusieurs.",
        developer: 'FromSoftware', publisher: 'Bandai Namco', released: '25 février 2022',
    },
    {
        id: 'dbsz', slug: 'dragon-ball-sparking-zero', title: 'Dragon Ball Sparking! Zero', detail: 'Édition Standard, PC', section: 'jeux', platform: 'Steam',
        price: 28000, oldPrice: 42000, region: 'Monde', ...steamArt(1790600, '88% 40%'), sample: true,
        description: 'Les combats aériens de la série Budokai Tenkaichi, avec plus de 180 personnages et des décors destructibles.',
        developer: 'Spike Chunsoft', publisher: 'Bandai Namco', released: '11 octobre 2024',
    },
    {
        id: 'cod-mw3', slug: 'call-of-duty-modern-warfare-3', title: 'Call of Duty: Modern Warfare III', detail: 'Édition Standard, PC', section: 'jeux', platform: 'Steam',
        price: 45000, region: 'Monde', ...steamArt(2519060, '46% 10%'),
        description: 'Une campagne solo, le multijoueur sur des cartes connues de la série et un mode Zombies en monde ouvert.',
        developer: 'Sledgehammer Games', publisher: 'Activision', released: '10 novembre 2023',
    },
    {
        id: 'hero', slug: 'elden-ring-shadow-erdtree', title: 'Elden Ring: Shadow of the Erdtree', detail: 'Extension, jeu de base requis', section: 'jeux', platform: 'Steam',
        price: 25000, region: 'Monde', ...steamInfo(2778580),
        cover: `${STEAM}/2778580/hero_capsule.jpg`,
        art: `${STEAM}/2778580/ss_c97bcad291f4f45d4be4594f34bd78921d961099.1920x1080.jpg`, focus: '50% 50%',
        description: "L’extension d’Elden Ring ouvre le royaume des Ombres : une nouvelle région, de nouvelles armes et de nouveaux boss.",
        developer: 'FromSoftware', publisher: 'Bandai Namco', released: '21 juin 2024',
    },
    {
        id: 'gta5', slug: 'gta-v-enhanced', title: 'Grand Theft Auto V Enhanced', detail: 'Histoire et GTA Online, PC', section: 'jeux', platform: 'Steam',
        price: 15000, oldPrice: 22000, region: 'Monde', ...steamArt(3240220, '92% 40%'),
        // L’extrait « A Safehouse in the Hills » : celui que Steam met en premier finit sur un carton de texte qui passait derrière le nôtre.
        clip: 'https://video.akamai.steamstatic.com/store_trailers/3240220/478153532/b74a7322cbaece3aac7ef4f5a07d498d92d1633b/1765478654/microtrailer.webm', sample: true,
        description: 'Trois braqueurs, une ville entière et GTA Online, dans la version PC remise à neuf en 2025.',
        developer: 'Rockstar North', publisher: 'Rockstar Games', released: '4 mars 2025',
    },
    {
        id: 'spiderman2', slug: 'marvels-spider-man-2', title: "Marvel’s Spider-Man 2", detail: 'Édition Standard, PC', section: 'jeux', platform: 'Steam',
        price: 36000, region: 'Monde', ...steamArt(2651280, '86% 40%'), sample: true,
        description: 'Peter Parker et Miles Morales se partagent New York, face à Kraven et à Venom.',
        developer: 'Insomniac Games', publisher: 'PlayStation Publishing', released: '30 janvier 2025',
    },
    {
        id: 'tekken8', slug: 'tekken-8', title: 'Tekken 8', detail: 'Édition Standard, PC', section: 'jeux', platform: 'Steam',
        price: 24000, oldPrice: 42000, region: 'Monde', ...steamArt(1778820, '14% 40%'), sample: true,
        description: 'Le duel entre Jin et Kazuya, 32 combattants au lancement et des matchs classés en ligne.',
        developer: 'Bandai Namco Studios', publisher: 'Bandai Namco', released: '26 janvier 2024',
    },
    {
        id: 'rdr2', slug: 'red-dead-redemption-2', title: 'Red Dead Redemption 2', detail: 'Histoire et Red Dead Online, PC', section: 'jeux', platform: 'Steam',
        price: 14000, oldPrice: 35000, region: 'Monde', ...steamArt(1174180, '80% 30%'), sample: true,
        description: "L’Amérique de 1899, la bande de Dutch van der Linde en fuite et un monde ouvert à parcourir à cheval.",
        developer: 'Rockstar Games', publisher: 'Rockstar Games', released: '5 décembre 2019',
    },
    {
        id: 'gowr', slug: 'god-of-war-ragnarok', title: 'God of War Ragnarök', detail: 'Édition Standard, PC', section: 'jeux', platform: 'Steam',
        price: 34000, region: 'Monde', ...steamArt(2322010, '66% 30%'), sample: true,
        description: 'Kratos et Atreus traversent les neuf royaumes à la recherche de réponses avant le Ragnarök.',
        developer: 'Santa Monica Studio', publisher: 'PlayStation Publishing', released: '19 septembre 2024',
    },
    {
        id: 'cp77', slug: 'cyberpunk-2077', title: 'Cyberpunk 2077', detail: 'Jeu de base, PC', section: 'jeux', platform: 'Steam',
        price: 22000, oldPrice: 36000, region: 'Monde', ...steamArt(1091500, '74% 30%'), sample: true,
        description: 'Un jeu de rôle dans Night City, où chaque implant et chaque choix changent la suite de votre histoire.',
        developer: 'CD PROJEKT RED', publisher: 'CD PROJEKT RED', released: '10 décembre 2020',
    },
    {
        id: 'wukong', slug: 'black-myth-wukong', title: 'Black Myth: Wukong', detail: 'Édition Standard, PC', section: 'jeux', platform: 'Steam',
        price: 36000, region: 'Monde', ...steamArt(2358720, '78% 20%'), sample: true,
        description: "Un jeu d’action tiré du Voyage en Occident : un bâton, des transformations et des dizaines de boss.",
        developer: 'Game Science', publisher: 'Game Science', released: '20 août 2024',
    },
    {
        id: 'hogwarts', slug: 'hogwarts-legacy', title: 'Hogwarts Legacy', detail: 'Édition Standard, PC', section: 'jeux', platform: 'Steam',
        price: 18000, oldPrice: 36000, region: 'Monde', ...steamArt(990080, '90% 50%'), sample: true,
        description: 'Une année à Poudlard dans les années 1800 : cours, sortilèges, balai et créatures à soigner.',
        developer: 'Avalanche Software', publisher: 'Warner Bros. Games', released: '10 février 2023',
    },
    {
        id: 'clair', slug: 'clair-obscur-expedition-33', title: 'Clair Obscur: Expedition 33', detail: 'Édition Standard, PC', section: 'jeux', platform: 'Steam',
        price: 29000, region: 'Monde', ...steamArt(1903340, '44% 40%'), sample: true,
        description: "Un jeu de rôle au tour par tour où l’on pare et esquive en temps réel, dans une Belle Époque imaginaire.",
        developer: 'Sandfall Interactive', publisher: 'Kepler Interactive', released: '24 avril 2025',
    },
    {
        id: 'minecraft', slug: 'minecraft-java-bedrock', title: 'Minecraft Java et Bedrock', detail: 'Les deux éditions, PC', section: 'jeux', platform: 'Minecraft', banner: '/jeux/minecraft.webp', art: '/jeux/minecraft.webp',
        price: 12500, region: 'Monde', face: 'Java + Bedrock',
        description: 'Construire, explorer et survivre, seul ou avec des amis. Une clé donne les deux éditions PC.',
        developer: 'Mojang Studios', publisher: 'Mojang Studios', released: '7 juin 2022',
    },

    { id: 'psn20', slug: 'carte-playstation-20', title: 'Carte PlayStation 20 €', detail: 'Crédit PlayStation Store', section: 'cartes', platform: 'PlayStation', price: 14500, region: 'Compte France', face: '20 €', visual: '/cartes/playstation.webp', sample: true, description: "20 euros à dépenser en jeux, extensions ou abonnements sur le PlayStation Store. Le compte doit être réglé sur la France." },
    { id: 'psn50', slug: 'carte-playstation-50', title: 'Carte PlayStation 50 €', detail: 'Crédit PlayStation Store', section: 'cartes', platform: 'PlayStation', price: 35500, region: 'Compte France', face: '50 €', visual: '/cartes/playstation.webp', sample: true, description: "50 euros à dépenser en jeux, extensions ou abonnements sur le PlayStation Store. Le compte doit être réglé sur la France." },
    { id: 'steam20', slug: 'carte-steam-20', title: 'Carte Steam 20 €', detail: 'Crédit porte-monnaie Steam', section: 'cartes', platform: 'Steam', price: 14500, region: 'Monde', face: '20 €', visual: '/cartes/steam.webp', sample: true, description: '20 euros ajoutés au porte-monnaie Steam. Le montant est converti dans la devise de votre compte.' },
    { id: 'xbox25', slug: 'carte-xbox-25', title: 'Carte Xbox 25 €', detail: 'Crédit Microsoft Store', section: 'cartes', platform: 'Xbox', price: 18000, region: 'Compte zone euro', face: '25 €', visual: '/cartes/xbox.webp', sample: true, description: '25 euros pour des jeux et des extensions sur Xbox et sur le Microsoft Store de Windows.' },
    { id: 'eshop25', slug: 'carte-nintendo-eshop-25', title: 'Carte Nintendo eShop 25 €', detail: 'Crédit Nintendo eShop', section: 'cartes', platform: 'Nintendo', price: 18000, region: 'Compte zone euro', face: '25 €', visual: '/cartes/nintendo.webp', sample: true, description: "25 euros pour acheter des jeux Switch et Switch 2 sur le Nintendo eShop." },

    { id: 'gpu1', slug: 'xbox-game-pass-ultimate-1-mois', title: 'Xbox Game Pass Ultimate', detail: 'Abonnement de 1 mois', section: 'abonnements', platform: 'Xbox', price: 17000, region: 'Monde', face: '1 mois', visual: '/cartes/game-pass.webp', sample: true, description: 'Un mois de Game Pass Ultimate, sur console, PC et en streaming.' },
    { id: 'psplus12', slug: 'playstation-plus-essential-12-mois', title: 'PlayStation Plus Essential', detail: 'Abonnement de 12 mois', section: 'abonnements', platform: 'PlayStation', price: 50000, region: 'Compte France', face: '12 mois', visual: '/cartes/ps-plus.webp', sample: true, description: 'Un an de jeu en ligne sur PS4 et PS5, avec des jeux ajoutés chaque mois.' },
    { id: 'nso12', slug: 'nintendo-switch-online-12-mois', title: 'Nintendo Switch Online', detail: 'Abonnement de 12 mois', section: 'abonnements', platform: 'Nintendo', price: 14500, region: 'Compte zone euro', face: '12 mois', visual: '/cartes/switch-online.webp', sample: true, description: 'Un an de jeu en ligne sur Switch, avec la sauvegarde en ligne et des classiques NES et Super NES.' },
    { id: 'eaplay1', slug: 'ea-play-1-mois', title: 'EA Play', detail: 'Abonnement de 1 mois', section: 'abonnements', platform: 'EA app', price: 4500, region: 'Monde', face: '1 mois', visual: '/cartes/ea-play.webp', sample: true, description: "Un mois d’accès aux jeux du catalogue EA Play et à des essais des nouveautés." },

    { id: 'win11', slug: 'windows-11-famille', title: 'Windows 11 Famille', detail: 'Licence pour 1 PC', section: 'logiciels', platform: 'Windows', price: 90000, region: 'Monde', face: '1 PC', sample: true, description: 'Une licence Windows 11 Famille pour un ordinateur compatible.' },
    { id: 'm365', slug: 'microsoft-365-personnel-12-mois', title: 'Microsoft 365 Personnel', detail: 'Abonnement de 12 mois', section: 'logiciels', platform: 'Windows', price: 62000, region: 'Compte zone euro', face: '12 mois', sample: true, description: 'Word, Excel, PowerPoint et 1 To de stockage OneDrive pour une personne, pendant un an.' },
];

/** Les ventes viennent de `lib/demo.ts` tant que la boutique est en démonstration. */
export const PRODUCTS: Product[] = [...LIST, ...FORTNITE].map(p => ({ ...p, sold: SOLD[p.slug], note: NOTES[p.slug] }));

/** Une page du menu : son titre et sa ligne d’explication. */
export const SHELVES = {
    catalogue: { title: 'Tout le catalogue', rest: 'Jeux, packs Fortnite, cartes cadeaux, abonnements et logiciels.', test: (_: Product) => true },
    jeux: { title: 'Jeux', rest: 'Une clé, à activer sur PC.', test: (p: Product) => p.section === 'jeux' },
    fortnite: { title: 'Fortnite', rest: 'Packs avec V-Bucks, tenues et objets.', test: (p: Product) => p.section === 'fortnite' },
    cartes: { title: 'Cartes cadeaux', rest: 'Du crédit pour votre compte.', test: (p: Product) => p.section === 'cartes' },
    abonnements: { title: 'Abonnements', rest: 'Au mois ou à l’année.', test: (p: Product) => p.section === 'abonnements' },
    logiciels: { title: 'Logiciels', rest: 'Une licence, un code.', test: (p: Product) => p.section === 'logiciels' },
    offres: { title: 'Promotions', rest: 'Le prix d’avant est barré.', test: (p: Product) => !!p.oldPrice && p.oldPrice > p.price },
} as const;
export type Shelf = keyof typeof SHELVES;

export const getProductBySlug = (slug: string) => PRODUCTS.find(p => p.slug === slug);
export const bySlugs = (...slugs: string[]) => slugs.map(s => PRODUCTS.find(p => p.slug === s)).filter((p): p is Product => !!p);

/** 35000 devient « 35 000 », avec une espace insécable, identique sur le serveur et dans le navigateur. */
export const money = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
export const discount = (p: Product) => (p.oldPrice && p.oldPrice > p.price ? Math.round((1 - p.price / p.oldPrice) * 100) : 0);

/** Note sur 5, tirée de la part d’avis positifs. */
export const stars = (p: Pick<Product, 'rating' | 'note'>) => (p.rating ? Math.round((p.rating.up / (p.rating.up + p.rating.down)) * 50) / 10 : p.note ?? 0);
export const decimal = (n: number) => n.toFixed(1).replace('.', ',');

/** Comment activer un code, plateforme par plateforme. */
export const ACTIVATION: Record<Platform, string[]> = {
    Steam: ['Ouvrez Steam et connectez-vous.', 'Menu Jeux, puis Activer un produit sur Steam.', 'Collez la clé et validez. Le jeu rejoint votre bibliothèque.'],
    'EA app': ['Ouvrez l’EA app et connectez-vous.', 'Menu principal, puis Utiliser un code.', 'Collez la clé et validez. Le jeu rejoint votre bibliothèque.'],
    PlayStation: ['Ouvrez le PlayStation Store sur la console ou le web.', 'Menu de votre profil, puis Utiliser des codes.', 'Entrez les 12 caractères. Le crédit s’ajoute au compte.'],
    Xbox: ['Ouvrez le Microsoft Store et connectez-vous.', 'Choisissez Utiliser un code.', 'Entrez les 25 caractères et confirmez.'],
    Nintendo: ['Ouvrez le Nintendo eShop sur la console.', 'Choisissez Saisir un code.', 'Entrez les 16 caractères et confirmez.'],
    'Epic Games': ['Connectez-vous sur epicgames.com.', 'Menu du compte, puis Utiliser un code.', 'Entrez le code et confirmez. L’objet apparaît au prochain lancement du jeu.'],
    PC: ['Ouvrez le lanceur du jeu et connectez-vous.', 'Choisissez Activer un produit ou Utiliser un code.', 'Collez la clé reçue et validez.'],
    Windows: ['Connectez-vous à votre compte Microsoft.', 'Ouvrez la page Utiliser un code de Microsoft.', 'Entrez les 25 caractères et confirmez.'],
    Minecraft: ['Ouvrez la page Utiliser un code sur minecraft.net.', 'Connectez-vous avec un compte Microsoft.', 'Entrez le code, puis téléchargez le lanceur.'],
};
