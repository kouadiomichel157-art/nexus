/** Le nom et le contact de la boutique, à un seul endroit. */
export const SITE = {
    name: 'GhostMarket',
    city: 'Abidjan',
    /** Adresse reprise de la première version du site. À remplacer par celle de GhostMarket. */
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? 'support@nexus.ci',
    url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://nexus-ten-topaz.vercel.app',
};
