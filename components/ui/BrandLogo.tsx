import { LOGO_PATHS } from '@/lib/logos';

/** Le logo d'une marque, à la couleur du texte. Sans tracé connu : la grille d'un bloc ou un écran, dessinés ici. */
export default function BrandLogo({ name }: { name: string }) {
    const path = LOGO_PATHS[name];
    if (path) return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={path} /></svg>;
    if (name === 'Minecraft') return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1.500 21.500 6.700 12 11.900 2.500 6.700Z" /><path opacity=".72" d="M2 8.300l9.200 5.100v9.300L2 17.500Z" /><path opacity=".45" d="M22 8.300l-9.200 5.100v9.300l9.200-5.200Z" /></svg>;
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 5h18v11H3zM8 20.500h8M12 16v4" /></svg>;
}
