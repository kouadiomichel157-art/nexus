/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            // Sources officielles Jeux Vidéo (Pour ta Marketplace)
            {
                protocol: 'https',
                hostname: 'shared.cloudflare.steamstatic.com', // Serveur d'images Steam
            },
            {
                protocol: 'https',
                hostname: 'shared.steamstatic.com', // Jaquettes et illustrations du catalogue
            },
            {
                protocol: 'https',
                hostname: 'cdn.akamai.steamstatic.com', // Autre serveur Steam fréquent
            },
            {
                protocol: 'https',
                hostname: 'images.igdb.com', // Base de donnée Twitch/IGDB
            },

            // Tes autres sources (Stock & Supabase)
            {
                protocol: 'https',
                hostname: 'images.unsplash.com',
            },
            {
                protocol: 'https',
                hostname: 'api.dicebear.com',
            },
            {
                protocol: 'https',
                hostname: 'placehold.co', // Added for placeholders used in fixes
            },
            {
                protocol: 'https',
                hostname: 'mybnwwxabhwtbqpvxlfz.supabase.co',
            },
        ],
    },
    // Les anciennes adresses du site mènent aux nouvelles pages.
    async redirects() {
        return [
            { source: '/catalog', destination: '/catalogue', permanent: true },
            { source: '/products/:slug', destination: '/product/:slug', permanent: true },
            { source: '/dashboard', destination: '/orders', permanent: false },
        ];
    },
};

export default nextConfig;
